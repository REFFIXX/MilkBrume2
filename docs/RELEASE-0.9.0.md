# MilkBrume2 0.9.0

<p align="center"><img src="https://github.com/REFFIXX/MilkBrume2/raw/main/milkflint/logo.svg" height="150" alt="The logo: a smiling milk drop with a 2"></p>

OpenWrt `main` · kernel **6.18.68** · GL.iNet GL-MT2500 and GL-MT2500A (Brume 2) only · **Monokai milk** theme.

The first glass of milk for the Brume 2. It is the firmware of MilkFlint4, made for a gateway without Wi-Fi.

> [!WARNING]
> This is a **beta**. It passed all our tests in virtual routers, and nobody has run it on a real Brume 2 yet. Flash it at home, with a cable, and read **Back to GL.iNet firmware** in the README first.

## What is in it

- **Burrow VPN**, **WireGuard**, and **Tailscale**, for the whole network or for one device, with a kill switch.
- **AdGuard Home**, **Device Control**, **Content Filtering**, and **banIP**.
- **VLANs and Ports** on a map of the two sockets.
- **Smart Queue**, against a high ping when somebody downloads.
- **USB**: share a disk, or use a modem or a phone as a second line.
- **Undo**: a change that cuts you off goes back by itself.
- **No Wi-Fi pages**, and no Wi-Fi drivers. The router has no radio, so the menu and the image do not have them.

## Terminal

<p align="center"><img src="https://raw.githubusercontent.com/wiki/REFFIXX/MilkFlint4/images/terminal.webp" width="100%" alt="The Terminal page: a shell of the router in Monokai colours"></p>

**Advanced → Terminal** is the command line of your router in the browser. No SSH program needed.

- Monokai colours, and smooth scrolling with a mouse wheel or a finger.
- Copy and paste with buttons, or with the keys you know from a terminal.
- Smaller or bigger text, and one button makes it as big as the window.
- The shell goes on when you look at another page, and closes when you sign out.

You are `root` there, so a command can change or delete everything.

## A flat map in Live Traffic

<p align="center"><img src="https://raw.githubusercontent.com/wiki/REFFIXX/MilkFlint4/images/world-map.webp" width="100%" alt="Live Traffic on the flat map: moving lines from home to countries all over the world"></p>

- Choose between the **globe** and a **2D map**, with the same moving traffic.
- Scroll to zoom, drag to move, and click a dot for that country.
- The globe, the map, and the devices can each **fill the whole window**.

## History

**System → History** shows every change of your settings, step by step: when it was, and what was different. **Go back to before this change** brings the old settings back.

## Why Is It Slow?

**Speed & Latency → Why Is It Slow?** gives one answer: the internet line, a full line, DNS, or the router. And it says what you can do.

## Which image?

Two kinds of the Brume 2 exist, and they look the same. The chip of the 2.5G port is from **MaxLinear** or from **Airoha**, and each has its own image. This command tells which one you have, in a terminal (SSH) on the router, with GL.iNet's firmware or OpenWrt:

```sh
dmesg | grep -iE 'en8811|airoha|gpy|maxlinear'
```

| It says | Take the image with |
|---|---|
| `GPY211` or `Maxlinear` | `glinet_gl-mt2500-squashfs` |
| `EN8811H` or `Airoha` | `glinet_gl-mt2500-airoha-squashfs` |

It says nothing? Restart the router and ask again right away. If you took the wrong one, only the internet port is dead. The LAN port works, so you can open the router and flash the other image.

## Install

- **From GL.iNet stock:** in its admin panel, open **System → Upgrade → Local Upgrade**, choose the file, and turn **Keep settings** off.
- **From official OpenWrt:** turn **Keep settings** off too.
- Use a file that ends in `squashfs-sysupgrade.bin`. The router restarts by itself after 3 to 5 minutes.
- Then open `http://192.168.1.1` with a cable in the LAN port.

## On-router checks

- A wired device and a phone both show online. The phone comes in through your own access point.
- The WAN link is up.
- Settings from the previous version are still there.

Did it work, or not? [Tell us](https://github.com/REFFIXX/MilkBrume2/issues), with the text of **Network diagnostics → Diagnostics bundle**. It has no passwords in it.
