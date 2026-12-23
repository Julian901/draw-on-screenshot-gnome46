<p align="center">
  <img src="docs/banner.png" alt="Draw on Screenshot · GNOME 46" width="640">
</p>

<p align="center"><a href="README.md">English</a> | <b>Русский</b></p>

<p align="center"><b>Рисование прямо в штатном скриншотере GNOME: карандаш, стрелки, фигуры, текст, цвета.</b></p>

<p align="center">
  <img alt="GNOME" src="https://img.shields.io/badge/GNOME-46-3584E4?style=flat-square">
  <img alt="Zorin" src="https://img.shields.io/badge/Zorin_OS-18-blue?style=flat-square">
  <img alt="License" src="https://img.shields.io/badge/License-GPL--3.0-green?style=flat-square">
</p>

<p align="center"><a href="#установка">Установка</a> · <a href="#как-пользоваться">Как пользоваться</a> · <a href="#что-изменено-в-форке">Отличия</a> · <a href="#лицензия">Лицензия</a></p>

---

![Панель рисования в штатном скриншотере GNOME](docs/panel.png)

Результат сохраняется в PNG и в буфер обмена.

## Установка

Скачайте `.shell-extension.zip` из [последнего релиза](https://github.com/Julian901/draw-on-screenshot-gnome46/releases/latest):

```sh
gnome-extensions install --force draw-on-screenshot@ricardojparram.shell-extension.zip
```

Выйдите и войдите в сеанс, затем:

```sh
gnome-extensions enable draw-on-screenshot@ricardojparram
```

## Как пользоваться

**Print Screen** → выделите область → выберите инструмент → нажмите кружок снимка. **Ctrl+Z** отменяет.

## Что изменено в форке

Перенос [Draw on Screenshot](https://github.com/ricardojparram/draw-on-screenshot-gnome-extension) на **GNOME 46 / Zorin OS 18**:

- исправлен клик по кнопке снимка при активном инструменте;
- GPU-предпросмотр пикселизации заменён обычным.

UUID сохранён, поэтому установка заменяет исходное расширение.

## Лицензия

[GPL-3.0](LICENSE)
