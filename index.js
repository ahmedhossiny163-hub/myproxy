const express = require('express');
const Unblocker = require('unblocker');

const app = express();

app.use(new Unblocker({ prefix: '/proxy/' }));

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="ar" dir="rtl">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>بروكسي</title>
    </head>
    <body style="font-family:sans-serif;text-align:center;margin-top:80px">
      <h2>ادخل رابط الموقع</h2>
      <form onsubmit="go(event)">
        <input id="u" placeholder="https://example.com" style="padding:10px;width:260px">
        <button style="padding:10px">افتح</button>
      </form>
      <script>
        function go(e) {
          e.preventDefault();
          let url = document.getElementById('u').value.trim();
          if (!url.startsWith('http')) url = 'https://' + url;
          location.href = '/proxy/' + url;
        }
      </script>
    </body>
    </html>
  `);
});

const port = process.env.PORT || 8080;
app.listen(port, () => console.log('Running on port ' + port));
