# Font: eurlatgr (Fedora's Linux console font)

`eurlatgr.woff2` is the **eurlatgr** 8x16 bitmap console font, the font Fedora's
installer sets for the Linux text console (tty). It is based on latarcyrheb-sun16.

- Source: the kbd project, `data/consolefonts/eurlatgr.psfu`
  (https://github.com/legionus/kbd/tree/master/data/consolefonts)
- License: GNU GPL v2 or later (see `eurlatgr-LICENSE-GPL-2.0.txt`)
- Change made: each pixel of the original 8x16 bitmap was converted to a square
  outline so browsers can use it as a web font. No glyph shapes were altered.

It looks sharpest at multiples of 16px (16, 32, 48...).
