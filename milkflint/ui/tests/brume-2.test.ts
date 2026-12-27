// The Brume 2 itself: two ports, and the internet is on eth0. The other way
// round (the Flint 2 has it on eth1) is an easy mistake when a change comes over.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import type { BuiltinPort } from '@/lib/api/network';
import { portLabel } from '../src/features/dashboard/ports.ts';
import { portRoleChanges, wanPort } from '../src/features/internet/model.ts';
import {
  deleteVlanChanges,
  draftFromVlan,
  parseVlanState,
  saveVlanChanges,
  validateVlanDraft,
} from '../src/features/vlans/model.ts';
import { section } from './uci-fixture.ts';

const root = new URL('../../../', import.meta.url);
const own = JSON.parse(
  readFileSync(new URL('package/milkflint/milkflint-ui/files/boards/glinet,gl-mt2500.json', root), 'utf8'),
) as {
  ports: Omit<BuiltinPort, 'role'>[];
};
const devices = own.ports.map((p) => p.device);

const network = () => [
  section('interface', 'loopback', { proto: 'static', device: 'lo', ipaddr: '127.0.0.1' }),
  section('device', 'br_lan', { type: 'bridge', name: 'br-lan', ports: ['eth1'] }),
  section('interface', 'lan', { proto: 'static', device: 'br-lan', ipaddr: '192.168.1.1', netmask: '255.255.255.0' }),
  section('interface', 'wan', { proto: 'dhcp', device: 'eth0' }),
];

test('OpenWrt gives eth0 the internet and eth1 the home network, and so does our file', () => {
  const board = readFileSync(new URL('target/linux/mediatek/filogic/base-files/etc/board.d/02_network', root), 'utf8');
  const block = board.slice(board.indexOf('glinet,gl-mt2500|'));
  assert.match(block.slice(0, block.indexOf(';;')), /ucidef_set_interfaces_lan_wan eth1 eth0/);
  assert.deepEqual(
    own.ports.map((p) => [p.device, portLabel({ ...p, role: 'lan' })]),
    [
      ['eth0', 'WAN'],
      ['eth1', 'LAN'],
    ],
  );
  assert.equal(wanPort(network(), 'eth0').port, 'eth0');
});

test('no code falls back to eth1 for the internet', () => {
  const walk = (dir: URL): URL[] =>
    readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
      e.isDirectory() ? walk(new URL(`${e.name}/`, dir)) : e.isFile() ? [new URL(e.name, dir)] : [],
    );
  const wrong = [new URL('milkflint/ui/src/', root), new URL('package/milkflint/milkflint-ui/files/', root)]
    .flatMap(walk)
    .filter((f) => /(\?\?|\|\||return|:|===|!==) 'eth1'/.test(readFileSync(f, 'utf8')))
    .map((f) => f.pathname.replace(root.pathname, ''));
  assert.deepEqual(wrong, []);
});

test('no code refuses eth0: on the Flint 2 it is the inside of the switch, here it is the internet', () => {
  for (const file of ['rpcd.uc', 'bin/mode-switch'])
    assert.doesNotMatch(
      readFileSync(new URL(`package/milkflint/milkflint-ui/files/features/mode/${file}`, root), 'utf8'),
      /'eth0'/,
    );
  assert.doesNotMatch(readFileSync(new URL('milkflint/ui/src/features/vlans/model.ts', root), 'utf8'), /MT7531/);
});

test('the LAN port can be the internet port, and back', () => {
  const res = portRoleChanges(network(), devices, 'eth1');
  assert.ok(res.ok);
  const lan = res.changes.find((c) => c.op === 'set' && c.section === 'br_lan');
  assert.ok(lan?.op === 'set');
  assert.deepEqual(lan.values['ports'], ['eth0']);
});

test('a tagged VLAN on the only LAN port, and home again', () => {
  const inputs = {
    network: network(),
    dhcp: [section('dhcp', 'lan', { interface: 'lan', start: '100', limit: '150', leasetime: '12h' })],
    firewall: [
      section('zone', 'zone_lan', { name: 'lan', network: ['lan'], input: 'ACCEPT', output: 'ACCEPT', forward: 'ACCEPT' }),
      section('zone', 'zone_wan', { name: 'wan', network: ['wan'], input: 'REJECT', output: 'ACCEPT', forward: 'DROP' }),
    ],
    wireless: [],
    devices: {},
    interfaces: [],
    builtin: own.ports.map((p): BuiltinPort => ({ ...p, role: p.device === 'eth0' ? 'wan' : 'lan' })),
    milkflint: [],
  };
  const state = parseVlanState(inputs);
  assert.equal(state.wanPort, 'eth0');
  const lan = state.networks.find((n) => n.id === 'lan');
  assert.deepEqual(lan?.untaggedPorts, ['eth1']);

  inputs.network.push(
    section('device', 'br_vlan20', { type: 'bridge', name: 'br-vlan20', ports: ['eth1.20'] }),
    section('interface', 'vlan20', { proto: 'static', device: 'br-vlan20', ipaddr: '192.168.20.1', netmask: '255.255.255.0' }),
  );
  const tagged = parseVlanState({ ...inputs, milkflint: [section('vlan', 'vlan20', { vid: '20' })] });
  const twenty = tagged.networks.find((n) => n.id === 'vlan20');
  assert.ok(twenty !== undefined);
  assert.deepEqual(twenty.taggedPorts, ['eth1']);
  assert.deepEqual(validateVlanDraft(draftFromVlan(twenty, tagged), tagged), {});
  // the port stays in the home network all the time: nobody is locked out
  for (const changes of [saveVlanChanges(draftFromVlan(twenty, tagged), tagged), deleteVlanChanges(twenty, tagged)])
    assert.equal(
      changes.some((c) => c.op === 'set' && c.section === 'br_lan'),
      false,
    );
});
