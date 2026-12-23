<p align="center">
  <img src="docs/banner.png" alt="Draw on Screenshot · GNOME 46" width="640">
</p>

<p align="center"><b>English</b> | <a href="README.ru.md">Русский</a></p>

<p align="center"><b>Annotate right inside the built-in GNOME screenshot tool: pencil, arrows, shapes, text, colors.</b></p>

<p align="center">
  <img alt="GNOME" src="https://img.shields.io/badge/GNOME-46-3584E4?style=flat-square">
  <img alt="Zorin" src="https://img.shields.io/badge/Zorin_OS-18-blue?style=flat-square">
  <img alt="License" src="https://img.shields.io/badge/License-GPL--3.0-green?style=flat-square">
</p>

<p align="center"><a href="#install">Install</a> · <a href="#usage">Usage</a> · <a href="#what-this-fork-changes">Changes</a> · <a href="#license">License</a></p>

---

![Drawing toolbar in the GNOME screenshot UI](docs/panel.png)

The result is saved as PNG and copied to the clipboard.

## Install

Download the `.shell-extension.zip` from the [latest release](https://github.com/Julian901/draw-on-screenshot-gnome46/releases/latest):

```sh
gnome-extensions install --force draw-on-screenshot@ricardojparram.shell-extension.zip
```

Log out and back in, then:

```sh
gnome-extensions enable draw-on-screenshot@ricardojparram
```

## Usage

**Print Screen** → select an area → pick a tool → press the round capture button. **Ctrl+Z** undoes.

## What this fork changes

A port of [Draw on Screenshot](https://github.com/ricardojparram/draw-on-screenshot-gnome-extension) to **GNOME 46 / Zorin OS 18**:

- fixed the click on the capture button while a tool is active;
- the GPU pixelation preview is replaced with a regular one.

The UUID is unchanged, so installing replaces the original extension.

## License

[GPL-3.0](LICENSE)
