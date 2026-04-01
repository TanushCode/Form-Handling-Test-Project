const express = require('express');
const path = require('path');

const app = express();
const port = process.env.PORT || 3000;

function escapeHtml(value) {
  return String(value || '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

app.use(express.urlencoded({ extended: false }));
app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.post('/submit', (req, res) => {
  const { studentName, branch, year } = req.body;

  res.send(`
    <!DOCTYPE html>
    <html lang="en">
    <head>
      <meta charset="UTF-8" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <title>Submitted Information</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          margin: 0;
          min-height: 100vh;
          display: grid;
          place-items: center;
          background: #959f06;
          color: #000000;
        }
        .card {
          background: linear-gradient(135deg, #c4da04 0%, #ab7a07 50%, #6c6a05 100%);
          padding: 32px;
          border-radius: 16px;
          box-shadow: 0 12px 30px rgba(0, 0, 0, 0.08);
          width: min(100%, 560px);
        }
        h1 {
          margin-top: 0;
          color: #0f172a;
        }
        p {
          font-size: 18px;
          margin: 12px 0;
        }
        a {
          display: inline-block;
          margin-top: 16px;
          color: #000000;
          text-decoration: none;
        }
      </style>
    </head>
    <body>
      <div class="card">
        <h1>Submitted Information</h1>
        <p>Student Name: ${escapeHtml(studentName)}</p>
        <p>Branch: ${escapeHtml(branch)}</p>
        <p>Year: ${escapeHtml(year)}</p>
        <a href="/">Go back</a>
      </div>
    </body>
    </html>
  `);
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
