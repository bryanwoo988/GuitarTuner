# Guitar Tuner 吉他调音器

手机听你拨弦，马上显示是哪一根弦、偏高还是偏低。标准调音 E A D G B E。
纯静态 PWA，没有服务器，离线可用；声音只在你的设备里分析。手机直放横放、iPad、电脑都有自己的排法。

- `pitch.js`：听音高（没有画面代码，可以单独测试）
- `tones.js`：「叮」和标准音，用算出来的，没有声音文件
- `app.js` / `style.css` / `index.html`：画面、麦克风、三种语言
- `theory.js`：和弦、音名、六线谱、刷弦、变调夹的资料，可以单独测试
- `learn.js`：小书本里的八页吉他知识
- `whatsnew.js`：更新后弹出的「更新了什么」
- `sw.js`：离线缓存，打开时直接用手机里存好的一份，新版在后台下载；名字以 `gtuner-` 开头

发新版：在 `app.js` 的 `RELEASES` 最前面加一条，把 `index.html` 里的 `?v=` 和 `sw.js` 里的 `VERSION` 改成同一个版本号，推到 `main`。`sw.js` 的版本号没改，手机就不会更新。

测试：`node --test tests/*.test.js`
