# MilkBrume2 0.9.1

<p align="center"><img src="https://github.com/REFFIXX/MilkBrume2/raw/main/milkflint/logo.svg" height="150" alt="The logo: a smiling milk drop with a 2"></p>

OpenWrt `main` · kernel **6.18.68** · GL.iNet GL-MT2500 and GL-MT2500A (Brume 2) only · **Monokai milk** theme.

> [!WARNING]
> This is a **beta**. It passed all our tests in virtual routers, and nobody has run it on a real Brume 2 yet. Flash it at home, with a cable, and read **Back to GL.iNet firmware** in the README first.

It has everything of MilkFlint4 3.2.12 that fits the Brume 2. Almost all of it is a wish or a report of one of you.

**In short**

- **Upgrade with one button**: the router finds the newest version, and gets it by itself.
- **The Terminal shows the icons of your prompt**, and takes a font of your own.

## Upgrade with one button

**System → Upgrade → Look for a new version.** Press **Get it**, and the router downloads the right file for its model and checks its checksum. It knows which of the two kinds of the Brume 2 you have. You choose if your settings stay, and press **Install**. Nothing is installed before that.

This version you still install the old way. The next one comes with the button.

## Also new

- **Terminal**: the icons of a prompt come from a Nerd Font, when your computer has a common one. The new font button takes any other font of your computer.
- **Software & Packages** installs a package from an `.apk` file, and brings it back after an upgrade.
- **Notifications** can tell you that your public address changed, with the new one and the one before. It is off until you turn it on.
- **Devices** has icons for an air conditioner, a robot vacuum, a TV box, and a gaming PC, and the logos of PlayStation, Xbox, ASUS ROG, and Razer.
- **The browser tab** starts with the name of your router.
- **Import reservations** has a clear button for the file.

## Fixed

- **Live Traffic** shows the real speed with hardware offload on, for the internet over a VLAN or PPPoE.
- **Import reservations** on an access point no longer warns about addresses outside the network.

## Safer

- **Each release proves where it comes from.** GitHub signs which commit and which workflow made the files. Check it with `gh attestation verify <file> -R REFFIXX/MilkBrume2`.
- Every tool that builds the firmware is fixed to one exact version.

## Thank you 🥛

- **Mikey** aka [@mikeyjmatthews](https://github.com/mikeyjmatthews), who is **AMAZE AMAZE** 😻, for the alert for a new public address.
- [@Format88](https://github.com/Format88), for the upgrade button, packages from a file, and the icons.
- [@donmimo](https://github.com/donmimo), who found **and fixed** the speed in Live Traffic.
- [@MilesTEG1](https://github.com/MilesTEG1), for the fonts in the Terminal, and for the first steps on a new router, seen with fresh eyes.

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

- **From MilkBrume2 0.9.0:** leave **Keep settings** on.
- **From GL.iNet stock:** in its admin panel, open **System → Upgrade → Local Upgrade**, choose the file, and turn **Keep settings** off.
- **From official OpenWrt:** turn **Keep settings** off too.
- Use a file that ends in `squashfs-sysupgrade.bin`. The router restarts by itself after 3 to 5 minutes.
- Then open `http://192.168.1.1` with a cable in the LAN port.

## On-router checks

- A wired device and a phone both show online. The phone comes in through your own access point.
- The WAN link is up.
- Settings from the previous version are still there.

Did it work, or not? [Tell us](https://github.com/REFFIXX/MilkBrume2/issues), with the text of **Network diagnostics → Diagnostics bundle**. It has no passwords in it.
