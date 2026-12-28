> [!IMPORTANT]
> **MilkBrume2 is now [LinkWRT](https://github.com/REFFIXX/LinkWRT).** The same firmware with a more professional name and look, and one home for all five routers. New versions come only there.
>
> **Your settings come along.** Get the `sysupgrade.bin` for your Brume 2 from [LinkWRT 4.0.0](https://github.com/REFFIXX/LinkWRT/releases/tag/v4.0.0-gl-mt2500), open **System → Upgrade**, choose the file, and leave Keep settings on. A Brume 2 is one of two models: [look first](https://github.com/REFFIXX/LinkWRT#which-brume-2). Everything here stays online.

<p align="center">
  <img src="media/banner.svg" width="100%" alt="MilkBrume2. The Brume 2, unlocked. For the GL-MT2500 and MT2500A: the quiet gateway. Now in beta.">
</p>

<p align="center">
  <b>A quiet gateway that keeps the fog outside.</b><br>
  No Wi-Fi, no fan, no account, no cloud. Just your network, guarded.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/status-beta-ffd866?style=flat-square&labelColor=2d2a2e" alt="Beta">
  <a href="https://openwrt.org"><img src="https://img.shields.io/badge/base-OpenWrt-78dce8?style=flat-square&labelColor=2d2a2e" alt="Based on OpenWrt"></a>
  <a href="https://milkflint.dk/demo4/"><img src="https://img.shields.io/badge/taste%20it-live%20demo-a9dc76?style=flat-square&labelColor=2d2a2e" alt="Live demo"></a>
  <a href="https://milkflint.dk"><img src="https://img.shields.io/badge/website-milkflint.dk-ab9df2?style=flat-square&labelColor=2d2a2e" alt="milkflint.dk"></a>
</p>

<h2><img src="https://img.shields.io/badge/%E2%97%8F-ff6188?style=flat-square" alt=""> The first glass is served</h2>

The **GL.iNet Brume 2 (`GL-MT2500` and `GL-MT2500A`)** has no Wi-Fi, and that is the point: it stands between the internet and everything you own. **MilkBrume2** is open-source firmware for it: stock **OpenWrt** and the smooth UI of the Flints, without the Wi-Fi pages it does not need.

**MilkBrume2 0.9.2** is a **beta**. It is for people who like to try things first, and who know the way back (it is below). What is in it: the [release notes](docs/RELEASE-0.9.2.md).

It follows **[MilkFlint4](https://github.com/REFFIXX/MilkFlint4)**, just like **[MilkFlint2](https://github.com/REFFIXX/MilkFlint2)** does: new features and fixes are made there first, and then they trickle down to here.

<table>
  <tr>
    <td width="50%"><a href="https://milkflint.dk/demo4/#/dashboard"><img src="media/home.png" alt="Home: ping, internet, Wi-Fi, and devices"></a></td>
    <td width="50%"><a href="https://milkflint.dk/demo4/#/vlans"><img src="media/vlans.png" alt="VLANs and Ports: a map of the sockets on the router"></a></td>
  </tr>
</table>

<p align="center"><sub>This is MilkFlint4, where it all comes from. <b><a href="https://milkflint.dk/demo4/">▶ Click around in the live demo</a></b>, no router needed.</sub></p>

<h2><img src="https://img.shields.io/badge/%E2%97%8F-fc9867?style=flat-square" alt=""> What we want to bring to the Brume 2</h2>

<table>
  <tr>
    <td width="50%" valign="top">
      <p><b>🛡️ Block the bad stuff</b><br>
      <b>banIP</b> stops known attackers at the door, and <b>AdGuard Home</b> stops ads and trackers for the whole house.</p>
    </td>
    <td width="50%" valign="top">
      <p><b>🔐 The VPN box</b><br>
      <b>Burrow VPN</b>, <b>WireGuard</b>, and <b>Tailscale</b>, for the whole network or for one device, with a kill switch.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <p><b>🏠 Come home from anywhere</b><br>
      Your own WireGuard server, set up with a QR code. <b>Cloudflare Tunnel</b> when your line has no public address.</p>
    </td>
    <td width="50%" valign="top">
      <p><b>🔀 VLANs you can understand</b><br>
      Keep guests, cameras, and <b>IoT</b> away from the rest, on a map of the ports.</p>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <p><b>🎮 Low ping under load</b><br>
      <b>Smart Queue</b> (CAKE) in front of any router or access point you already have.</p>
    </td>
    <td width="50%" valign="top">
      <p><b>🛟 You can’t lock yourself out</b><br>
      A change that cuts you off goes back by itself, and snapshots take you back to settings that worked.</p>
    </td>
  </tr>
</table>

<h2><img src="https://img.shields.io/badge/%E2%97%8F-78dce8?style=flat-square" alt=""> The router</h2>

<table>
  <tr>
    <th width="150"></th>
    <th align="left">GL.iNet Brume 2 (<code>GL-MT2500 / A</code>)</th>
  </tr>
  <tr>
    <td width="150"><b>Processor</b></td>
    <td>MediaTek MT7981B (Filogic 820), 2 × Arm Cortex-A53 at 1.3 GHz</td>
  </tr>
  <tr>
    <td width="150"><b>Memory</b></td>
    <td>1 GB DDR4</td>
  </tr>
  <tr>
    <td width="150"><b>Storage</b></td>
    <td>8 GB eMMC</td>
  </tr>
  <tr>
    <td width="150"><b>Wi-Fi</b></td>
    <td>None</td>
  </tr>
  <tr>
    <td width="150"><b>WAN</b></td>
    <td>1 × 2.5 Gbit/s</td>
  </tr>
  <tr>
    <td width="150"><b>LAN</b></td>
    <td>1 × 1 Gbit/s</td>
  </tr>
  <tr>
    <td width="150"><b>USB</b></td>
    <td>1 × USB 3.0, for a disk, a modem, or a phone</td>
  </tr>
  <tr>
    <td width="150"><b>Controls</b></td>
    <td>Reset button</td>
  </tr>
  <tr>
    <td width="150"><b>Case</b></td>
    <td><code>GL-MT2500</code>: plastic · <code>GL-MT2500A</code>: aluminium</td>
  </tr>
  <tr>
    <td width="150"><b>OpenWrt</b></td>
    <td><code>mediatek/filogic</code>, <code>glinet_gl-mt2500</code> and <code>glinet_gl-mt2500-airoha</code></td>
  </tr>
</table>

<h2><img src="https://img.shields.io/badge/%E2%97%8F-a9dc76?style=flat-square" alt=""> Which image?</h2>

Two kinds of the Brume 2 exist, and they look the same. The chip of the 2.5G port is from **MaxLinear** or from **Airoha**, and each has its own image. This command tells which one you have, in a terminal (SSH) on the router, with GL.iNet's firmware or OpenWrt:

```sh
dmesg | grep -iE 'en8811|airoha|gpy|maxlinear'
```

| It says | Take the image with |
|---|---|
| `GPY211` or `Maxlinear` | `glinet_gl-mt2500-squashfs` |
| `EN8811H` or `Airoha` | `glinet_gl-mt2500-airoha-squashfs` |

It says nothing? Restart the router and ask again right away. If you took the wrong one, only the internet port is dead. The LAN port works, so you can open the router and flash the other image.

<h2><img src="https://img.shields.io/badge/%E2%97%8F-78dce8?style=flat-square" alt=""> Install</h2>

> [!WARNING]
> This is a **beta**. Do not flash it on a router that you need today.

1. Find out which image you need: see above.
2. In GL.iNet's admin panel, open **System → Upgrade → Local Upgrade**, choose the file that ends in `sysupgrade.bin`, and turn **Keep settings** off.
3. Wait 3 to 5 minutes. The router restarts by itself.
4. Connect a cable to the **LAN** port, and open `http://192.168.1.1`.

<details>
<summary><b>Back to GL.iNet firmware</b></summary>

GL.iNet's bootloader has a recovery page. Their [guide](https://docs.gl-inet.com/router/en/4/faq/debrick/) shows how to open it: hold **Reset** while you connect the power, until the light has flashed blue 5 times and turns white. Then give your computer the address `192.168.1.2`, and open `http://192.168.1.1`.

**Try to open that page before you flash.** The OpenWrt developers had a Brume 2 whose bootloader did not accept any image there, and people in GL.iNet's forum saw the same on early ones. On such a router the way back is a serial cable.

</details>

<h2><img src="https://img.shields.io/badge/%E2%97%8F-ffd866?style=flat-square" alt=""> The road to milk</h2>

- [x] 🧪 Prove it on one router: **[MilkFlint4](https://github.com/REFFIXX/MilkFlint4)**
- [x] 👯 Prove it can move to another: **[MilkFlint2](https://github.com/REFFIXX/MilkFlint2)**
- [x] 🐧 OpenWrt supports the Brume 2
- [x] 🔍 Teach the UI to find out what a router can do
- [x] 🔧 Build the first images for the `GL-MT2500` and `GL-MT2500A`: one for each 2.5G chip
- [x] 🧩 A home page for a router without Wi-Fi
- [ ] 🧭 A safe way back to the GL.iNet firmware
- [x] 🤖 Test every change by itself, before it gets to your router
- [ ] 🤝 First testers with a Brume 2
- [ ] 🚀 First release
- [ ] 🥛 Milk for everyone :D :D

The beta is ready for people who like to try things first.

<h2><img src="https://img.shields.io/badge/%E2%97%8F-ab9df2?style=flat-square" alt=""> The milk family</h2>

| Firmware | Router | What it is | Status |
|---|---|---|---|
| [MilkFlint4](https://github.com/REFFIXX/MilkFlint4) | Flint 4 (`GL-BE14000`) | Wi-Fi 7 router, where it all starts | **[Ready](https://github.com/REFFIXX/MilkFlint4/releases/latest)** |
| [MilkFlint2](https://github.com/REFFIXX/MilkFlint2) | Flint 2 (`GL-MT6000`) | Wi-Fi 6 router | **[Ready](https://github.com/REFFIXX/MilkFlint2/releases/latest)** |
| [MilkBeryl7](https://github.com/REFFIXX/MilkBerylBeryl7) | Beryl 7 (`GL-MT3600BE`) | Travel router with Wi-Fi 7 | [Beta](https://github.com/REFFIXX/MilkBerylBeryl7/releases) |
| [MilkBerylAX](https://github.com/REFFIXX/MilkBerylAX) | Beryl AX (`GL-MT3000`) | Travel router with Wi-Fi 6 | [Beta](https://github.com/REFFIXX/MilkBerylAX/releases) |
| [MilkBeryl](https://github.com/REFFIXX/MilkBeryl) | Beryl (`GL-MT1300`) | Small travel router with a microSD slot | Coming Soon™ |
| **MilkBrume2** | Brume 2 (`GL-MT2500 / A`) | Security gateway without Wi-Fi | You are here |
| [MilkUI](https://github.com/REFFIXX/MilkUI) | Any OpenWrt router | The UI as a package | [Beta](https://github.com/REFFIXX/MilkUI/releases) |

<h2><img src="https://img.shields.io/badge/%E2%97%8F-a9dc76?style=flat-square" alt=""> Want to help?</h2>

- ⭐ **Star the repo**, so that more people find it.
- 💬 **[Open an issue](https://github.com/REFFIXX/MilkBrume2/issues)** and tell us what works on your router, and what does not.
- 🧈 Have a Flint 2 or Flint 4? You can have the whole thing **today**: [MilkFlint2](https://github.com/REFFIXX/MilkFlint2) · [MilkFlint4](https://github.com/REFFIXX/MilkFlint4)

<br>

<p align="center">
  <b>Smooth. Milky. AMAZE AMAZE.</b><br>
  <sub>MilkBrume2 is a community project for <a href="https://openwrt.org">OpenWrt</a>, and not made by GL.iNet or the OpenWrt project.</sub>
</p>
