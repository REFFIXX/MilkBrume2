# MilkBrume2 — agent notes

OpenWrt firmware for **GL-MT2500 / GL-MT2500A (Brume 2)** · MT7981B · kernel **6.18** · no Wi-Fi · React shell in `milkflint/ui`. The repository is `REFFIXX/MilkBrume2`.

## Must-know

- **MilkFlint4 comes first.** This firmware is MilkFlint4 for the Brume 2: the same code, without what the Brume 2 has no hardware for. A fix or a feature that both can use goes into MilkFlint4, and comes here with its next release. Only what is about this board is changed here. See **Following MilkFlint4**.
- **Base:** OpenWrt `main` `204b548ec5`, the one of MilkFlint4 3.2.7.
- **Version:** `milkflint/diffconfig` → `CONFIG_VERSION_NUMBER` (currently **0.9.0**). Tags: `v*`. Firmware CI: `build-openwrt.yml` runs on the owner's self-hosted runner for each push to `main` (artifact) and each `v*` tag (GitHub release). A push to `main` builds nothing when it changes only files of its `paths-ignore` list, or when a `v*` tag is on the same commit. `build-firmware.yml` is the manual build on GitHub's runners; `build-openwrt.yml` runs its steps by name through `scripts/workflow-step.py`.
- **Release notes:** `docs/RELEASE-*.md`. GitHub release publishes from that workflow after a successful world build.
- **Pull-request gate** (`.github/workflows/check.yml`, also on push to `main`):
  - `python3 scripts/check-milkflint.py`
  - `python3 scripts/release-prep.py --self-test`
  - `python3 scripts/release-prep.py --check`
  - `python3 scripts/require-green-check.py --self-test`
  - `python3 scripts/upstream-watch.py --self-test`
  - `ucode -c` compile check on router ucode plugins and scripts
  - `cd milkflint/ui && pnpm check` (needs Node ^24.11, pnpm, Playwright Chromium)
  - Committed UI under `package/milkflint/milkflint-ui/htdocs` must match `node scripts/package.ts`
- **The runner** is on the owner's PC, next to the one of MilkFlint4, with the label `milkbrume2`. It builds in `~/openwrt-build-milkbrume2` and `~/openwrt-vm-build-milkbrume2`; the downloads and ccache in `~/openwrt-cache` are shared. Do not edit or build there by hand. `scripts/wait-for-pc.sh` lets a job wait while the other runner has one. The repository is public, so never give a workflow with a `pull_request` trigger `runs-on: self-hosted`.
- **VM test** (`.github/workflows/vm-test.yml`, `milkflint/vm-tests/`): runs on the same PC with KVM. It builds this firmware's packages for a PC and starts them in two virtual machines: an upgrade from the last release with every feature on, and a clean flash with a power cut and a snapshot that is put back. A release waits for it. To test a branch, push it as `vm-test/<name>`. It has no Brume 2 radios, switch, or flash, so it says nothing about those.
- **Packet tests** (`network-tests.yml`, `milkflint/ui/tests/router/`) and **Router tests** (`router-tests.yml`, `milkflint/router-tests/`) run on GitHub's machines, on pull requests and `main`. A release waits for both, and for the VM test.
- Every page of the UI has a test in `milkflint/vm-tests/vm/features/<page>.sh`, or a line with the reason in `milkflint/vm-tests/untested.txt`. `scripts/check-image.py` stops the build when a package of `milkflint/diffconfig` is not in the image. Do not loosen a check to make a build pass.
- **Gates:** `milkflint/router.json` says what this router has: ports, bands, screen, and chips. `scripts/check-router.py` stops the check and the firmware build when a driver, page, image, or port name of another router gets in, and the UI build leaves out a page that needs a part the router lacks. A release also waits for `sync-from-milkflint4.py --source-green`: the MilkFlint4 commit in `milkflint/milkflint4-sync.json` has to pass all its own tests, with the VM test.
- **Hardware scope:** GL-MT2500 and GL-MT2500A (Brume 2) **only**: MT7981B (2 × Cortex-A53), 1 GB RAM, 8 GB eMMC, kernel **6.18**, no Wi-Fi, no fan.
- **Two images from one build:** `glinet_gl-mt2500` has the MaxLinear 2.5G chip (its driver is in the kernel) and `glinet_gl-mt2500-airoha` has the Airoha one (`kmod-phy-airoha-en8811h` and `airoha-en8811h-firmware`). `CONFIG_TARGET_MULTI_PROFILE` builds both with one root file system, so both chips’ packages are in `milkflint/diffconfig`. A release has both.
- **No Wi-Fi:** `router.json` has `"wifi": []`, so the Wi-Fi pages are not in the build, and hostapd, usteer, mesh11sd, and mt76 are not in the image. The source of the pages and their plugins stays, because it is the same as in MilkFlint4.
- **Explicit prohibitions:**
  - Do not add `gl-be14000` (GL-BE14000) or any other GL.iNet board, image target, DTS, or U-Boot addition.
  - Do not add Wi-Fi packages, or a chip that `milkflint/router.json` does not have.
  - Do not rebase `mt76` or add custom `mt76` patches.
  - Do not add vendor `mt_wifi` SDK blobs.
  - Do not paste another board's packet-steering, WED, CAKE ECN, GRO, or IRQ maps, and do not add PPE/QDMA shaping or other board sysctls as fixes.
- **Port contract** (`target/linux/mediatek/dts/mt7981b-glinet-gl-mt2500.dtsi`). There is no switch:
  - `eth0`: **2.5G WAN** (`gmac0` → MaxLinear GPY211C, or Airoha EN8811H)
  - `eth1`: **1G LAN** (`gmac1` → the PHY inside the MT7981B), in `br-lan`
  - `eth1` can be in the home network and carry tagged VLANs at the same time. The rule of MilkFlint2 against that (MT7531) must not come here.
  - MilkFlint2 refuses `eth0` in many places, because there it is the inside of the switch. `milkflint/ui/tests/brume-2.test.ts` fails when such a rule, or `eth1` as the internet port, comes over.
- **Smart Queue & tuning:** Smart Queue (`sqm-scripts`, `kmod-sched`, `kmod-sched-core`, `kmod-sched-cake`, `kmod-sched-ctinfo`, `kmod-ifb`) is installed and **off** on first boot (`enabled=0`). Performance Tuning writes stock UCI and sysctl only. No WED toggle.
- **Upgrade policy:** **Keep settings: OFF** (`sysupgrade -n`) when coming from GL.iNet stock, official OpenWrt, or older MilkFlint builds. Keep settings stays safe across future MilkBrume2 releases only; treat UCI defaults and migrations as user data.
- **Cloud agents:** prefer `PATH=/usr/local/bin:$PATH` so Node **24.11** wins over `/exec-daemon` Node 22.
- **Research:** Context.dev for OpenWrt/mt76; Context7 for Vitest/React/Vite; Supermemory for durable project memory.

## Following MilkFlint4

- `scripts/sync-from-milkflint4.py` merges a MilkFlint4 release into this tree. `milkflint/milkflint4-sync.json` says which one it has (`commit`), which names change (`words`), and what stays out (`skip`). OpenWrt's own files, such as `mt76` and the kernel patches, come over unchanged.
- `sync-milkflint4.yml` does that once a day for a new release: a branch `sync/v*`, a pull request, the checks, and the VM test. The owner merges it. A conflict makes the pull request a draft.
- After a merge, solve a conflict by taking the MilkFlint4 side and putting back only what is about this board: `eth0` for the internet and `eth1` for the LAN, no switch, no Wi-Fi, 2.5G instead of 10G, no LCD. Then build the UI again (`pnpm exec vite build && node scripts/package.ts`).
- `mt76`, `hostapd`, `netifd`, `uci`, and `firewall4` are held at the revisions of MilkFlint4 (`HELD_PINS` in `scripts/check-milkflint.py`). They move there first. Never move one here to get past a failed build.
- Do not reword a text or tidy up a shared file here. Each such change is a conflict in the next merge.

## Repository architecture

- This repository is the OpenWrt build tree. Brume 2 configuration lives in `milkflint/diffconfig`; boot-enable policy lives in `milkflint/boot-policy.txt`; board DTS lives at `target/linux/mediatek/dts/mt7981b-glinet-gl-mt2500.dtsi`; MilkFlint packages live under `package/milkflint`; the React UI source lives in `milkflint/ui`.
- Every feed in `feeds.conf.default` is pinned to one commit, the same as in MilkFlint4. Keep kernel modules aligned with this firmware's kernel/configuration; do not install snapshot `kmod-*` packages from openwrt.org.
- The React UI is the primary everyday management interface. Full LuCI is an **Advanced** opt-in only, from **LuCI access** under Advanced (`milkflint.luci.access`, default `0`). While off, `/cgi-bin/luci/` redirects back to MilkBrume2. Turning it on enables `uhttpd` `ucode_prefix` `/cgi-bin/luci=/usr/share/ucode/luci/uhttpd.uc` (`uhttpd-mod-ucode`) for third-party LuCI apps, with an optional background auto-off maintenance timer (`milkflint.luci.until`).
- UI theme values belong in the shared theme system under `milkflint/ui/src/theme`; feature pages should follow the existing feature, API, rpcd ACL, UCI, and shared-component patterns.

## Hardware and compatibility

- Target only the GL.iNet GL-MT2500 (Brume 2), MediaTek Filogic / MT7981B, kernel 6.18. Keep WAN PHY, USB 3.0 storage/sharing, and upgrade behavior board-specific and explicit.
- The two ports `eth0` and `eth1` can both be restarted from Network diagnostics.
- There is no fan.
- The board has 2 small cores and 1 GB. Look at CPU before something is on by default.
- The bootloader’s recovery page did not accept images on some routers, so a bad image may need a serial cable. Be extra careful with what is written to the eMMC.
- **Never claim hardware validation without real GL-MT2500 testing.** Build/UI/static checks verify wiring and regressions, not physical RF, PHY link, or sysupgrade behavior.

## Development guardrails

- Check the current GitHub `main`, tags, release notes, and working tree before work. Retain and inspect untracked work before syncing.
- Never import BE14000-only hardware assumptions (`lcd-setup`, 6 GHz, 10G/RTL8261/YT9224, SFP, or BE14000 tuning/WED/IRQ maps).
- Prefer selective upstream fixes tracked in `milkflint/upstream-accepted.txt`. Do not rebase `mt76` or change kernel architecture without a regression plan and explicit GL-MT2500 hardware validation.
- Keep explanatory help focused on settings where a wrong choice can cause trouble. Reuse shared UI patterns instead of adding duplicate components or parallel systems.
- Static + UI checks locally: run the 5 Python scripts above from the repo root, then `cd milkflint/ui && pnpm check`.
- Keep `milkflint/diffconfig`, `docs/RELEASE-<version>.md`, version tags, and published artifacts consistent. Do not create a release or trigger a full firmware build as part of routine UI work.
- Do not add other GL.iNet boards or port BE14000-only UI/packages (such as `lcd-setup`, 6 GHz, 10G WAN, or PWM fan controls).

## Learned User Preferences

- Always ship **Monokai milk** as the look everywhere (React shell and LuCI Footstrap); do not drift to other default themes.
- UX quality bar: polish, motion, and smooth interactions — “we make it smooth, we make it AMAZE AMAZE.”
- Use `explain()` with optional `recommended` cues rendered inside **Why?** so defaults stay scannable without cluttering rows.
- Hardware UX pages must include **help tips** so controls are self-explanatory.
- Plan features for **GL-MT2500** only. Do not import another board's packet steering, WED, CAKE, GRO, or IRQ maps.
- Never claim hardware validation without real GL-MT2500 testing.
- Keep future MilkBrume2 upgrades **config-safe**; coming from GL.iNet stock, official OpenWrt, or older MilkFlint defaults **Keep settings** OFF.

## Learned Workspace Facts

- MilkBrume2 stays on OpenWrt `main` (the base of MilkFlint4) / kernel 6.18 / GL-MT2500, without Wi-Fi.
- Theme source of truth: `milkflint/ui/src/theme/themes/monokai-milk.ts` and `DEFAULT_THEME_ID` in `themes/index.ts`.
- Front-panel LCD features do not exist on GL-MT2500 (`lcd-setup` is intentionally absent).

## Domain ownership & change checklist

Shared UCI configs are mutated by multiple features. Before changing one, check every feature in that domain so edits stay coordinated:

| Domain | Features | Shared contract / invariant |
| --- | --- | --- |
| **WAN & switching** | `internet`, `mode`, `lan`, `ipv6`, `static-routes`, `mwan3`, `modem`, `network-devices`, `vlans`, `sqm` | Any page writing `sqm` must call `syncSmartQueue` / `afterSqm`. Port roles follow `eth0` (2.5G WAN) and `eth1` (1G LAN). |
| **Wi-Fi radio stack** | `wifi`, `wifi-driver`, `wifi-guest`, `wifi-roaming`, `mesh`, `wifi-health`, `wifi-scan`, `radar-scan` | Not in this firmware: the router has no radio. The code stays the same as in MilkFlint4. Always resolve via `resolve_radio()` / `hostapd_state()` in `features/wifi/rpcd.uc` — never hardcode `hostapd-${phy}.conf`. |
| **DNS & filtering** | `dns`, `adguardhome`, `content-filtering`, `banip`, `firewall-log`, `device-control` | AdGuard Home ships in-image (`PACKAGE_FEED_READY = false`); do not add stale `milkflint-packages.pages.dev` repos or `adguardhome@milkflint` tags. |
| **VPN & remote** | `burrow-vpn`, `vpn-client`, `remote-access`, `tailscale`, `cloudflared`, `dynamic-dns`, `ssh` | Burrow settings go through Burrow's ubus API. Secrets under `/etc/milkflint/` use `0o700` dir / `0o600` file mode. |
| **Platform & security** | `packages`, `apk-pins`, `upgrade`, `backup-reset`, `logs`, `schedules`, `usb-share`, `luci-access` | History files persisted across reboots must be listed in `keep.d/milkflint`. Only `luci-access` may contain `/cgi-bin/luci` links. No `lcd-setup` on GL-MT2500. |

## Notes

- **Undo** (`features/undo`, `src/lib/undo.ts`): a save that can lock a person out goes through `useApply` or `withUndo`. **Watch** (`features/watch`) is one daemon for the week and the alerts. **Speed limits** (`features/device-limits`) are `tc` police filters; call `milkflint.sqm sync` after a change to a limit or a queue.
- `features/ssh` contains panels used by Router Access and is not a standalone feature page.
- `scripts/check-milkflint.py` enforces multi-radio hostapd lookup, no stale `@milkflint` feed while `PACKAGE_FEED_READY = false`, `rpcd.uc` security hygiene (`writefile` / `0o600` secrets), `keep.d/milkflint` persistence entries, single `/cgi-bin/luci` exit, `SAVE_EVERY >= 300s`, boot-policy init states, and Brume 2-only diffconfig/workflow checks.
- `scripts/release-prep.py` checks version, `docs/RELEASE-<version>.md` (including the 3 required on-router checks), and `README.md` alignment.
