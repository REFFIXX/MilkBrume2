# MilkBrume2 0.9.2

<p align="center"><img src="https://github.com/REFFIXX/MilkBrume2/raw/main/milkflint/logo.svg" height="150" alt="The logo: a smiling milk drop with a 2"></p>

OpenWrt `main` · kernel **6.18.68** · GL.iNet GL-MT2500 and GL-MT2500A (Brume 2) only · **Monokai milk** theme.

> [!WARNING]
> This is a **beta**. It passed all our tests in virtual routers, and nobody has run it on a real Brume 2 yet. Flash it at home, with a cable, and read **Back to GL.iNet firmware** in the README first.

A small hotfix for **Smart Queue**. Do you use it? Then take this one: **System → Upgrade** gets it with one button.

## Fixed

- **Smart Queue works on the internet port.** When you turned it on, it started on the LAN port. Downloads then got the speed that you set for uploads, and uploads the speed for downloads.
- **The upgrade puts it right by itself.** Your speeds and the switch stay as you set them. A queue that you put on another port yourself is left alone.
- **Smart Queue tells you** when it runs on a port of your home network.

Smart Queue is off until you turn it on. Never used it? Then nothing changes for you.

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

- **From MilkBrume2 0.9.0 or 0.9.1:** leave **Keep settings** on.
- **From GL.iNet stock:** in its admin panel, open **System → Upgrade → Local Upgrade**, choose the file, and turn **Keep settings** off.
- **From official OpenWrt:** turn **Keep settings** off too.
- Use a file that ends in `squashfs-sysupgrade.bin`. The router restarts by itself after 3 to 5 minutes.
- Then open `http://192.168.1.1` with a cable in the LAN port.

## On-router checks

- A wired device and a phone both show online. The phone comes in through your own access point.
- The WAN link is up.
- Settings from the previous version are still there.
- With Smart Queue on, **More settings** on its page shows `eth0`, your internet port.

Did it work, or not? [Tell us](https://github.com/REFFIXX/MilkBrume2/issues), with the text of **Network diagnostics → Diagnostics bundle**. It has no passwords in it.
