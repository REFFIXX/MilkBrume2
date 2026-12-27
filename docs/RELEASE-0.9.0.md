# MilkBrume2 0.9.0

<p align="center"><img src="https://github.com/REFFIXX/MilkBrume2/raw/main/milkflint/logo.svg" height="150" alt="The logo: a smiling milk drop with a 2"></p>

OpenWrt `main` · kernel **6.18.68** · GL.iNet GL-MT2500 and GL-MT2500A (Brume 2) only · **Monokai milk** theme.

The first glass of milk for the Brume 2. It is the firmware of MilkFlint4, made for a gateway without Wi-Fi. It is a **test version**. Read **Which image?** below and **Back to GL.iNet firmware** in the README before you flash.

## What is in it

- **Burrow VPN**, **WireGuard**, and **Tailscale**, for the whole network or for one device, with a kill switch.
- **AdGuard Home**, **Device Control**, **Content Filtering**, and **banIP**.
- **VLANs and Ports** on a map of the two sockets.
- **Smart Queue**, against a high ping when somebody downloads.
- **USB**: share a disk, or use a modem or a phone as a second line.
- **Live Traffic** with a globe and a flat map, over the whole page if you like.
- **Terminal**: the command line of the router in the browser, in Monokai colours.
- **History** shows what changed, and **Why Is It Slow?** looks for the cause.
- **Undo**: a change that cuts you off goes back by itself.
- **No Wi-Fi pages**, and no Wi-Fi drivers. The router has no radio, so the menu and the image do not have them.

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
