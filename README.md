# Draw on Screenshot · GNOME 46

Рисование прямо в штатном скриншотере GNOME: карандаш, стрелки, фигуры, текст и цвета. Результат сохраняется в PNG и буфер обмена.

![Панель рисования в штатном скриншотере GNOME](docs/panel.png)

Модификация [Draw on Screenshot](https://github.com/ricardojparram/draw-on-screenshot-gnome-extension) для **GNOME 46 / Zorin OS 18**. Исправлен клик по кнопке снимка при активном инструменте. GPU-просмотр пикселизации заменён обычным предпросмотром.

## Установка

Скачайте `.shell-extension.zip` из [Releases](https://github.com/Julian901/draw-on-screenshot-gnome46/releases/latest):

```sh
gnome-extensions install --force draw-on-screenshot@ricardojparram.shell-extension.zip
```

Выйдите и войдите в сеанс, затем:

```sh
gnome-extensions enable draw-on-screenshot@ricardojparram
```

**Print Screen** → выделите область → выберите инструмент → нажмите кружок снимка. **Ctrl+Z** — отмена.

Лицензия: [GPL-3.0](LICENSE). UUID сохранён: установка заменяет исходное расширение.
