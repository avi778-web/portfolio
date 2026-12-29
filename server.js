const express = require('express');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const ROOT_DIR = __dirname;

const IMMUTABLE_EXT = /\.(jpg|jpeg|png|webp|avif|svg|woff2|woff|mp3|wav|mp4|webm)$/i;

function setCacheHeaders(res, filePath) {
  if (IMMUTABLE_EXT.test(filePath)) {
    res.setHeader('Cache-Control', 'public, max-age=604800, stale-while-revalidate=86400');
  } else {
    res.setHeader('Cache-Control', 'no-cache');
  }
}

// Serve attached assets under public/ (e.g. /assets/aistudio/*)
app.use(
  express.static(path.join(ROOT_DIR, 'public'), {
    dotfiles: 'ignore',
    setHeaders: setCacheHeaders,
  })
);

// Serve static assets (HTML, CSS, JS, images, fonts, audio, video)
app.use(
  express.static(ROOT_DIR, {
    index: 'index.html',
    extensions: ['html'],
    dotfiles: 'ignore',
    setHeaders: setCacheHeaders,
  })
);

// Serve index.html only for extensionless GET routes; return 404 for missing assets
app.use((req, res) => {
  if (req.method === 'GET' && !path.extname(req.path)) {
    res.setHeader('Cache-Control', 'no-cache');
    return res.sendFile(path.join(ROOT_DIR, 'index.html'));
  }
  return res.status(404).send('Not Found');
});

app.listen(PORT, HOST, () => {
  console.log(`Portfolio server running at http://${HOST}:${PORT}`);
});
