const express = require('express');
const path    = require('path');
const app     = express();
const PORT    = 3000;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/',        (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
app.get('/layout',  (req, res) => res.sendFile(path.join(__dirname, 'public', 'SobkoLab14-1.htm')));
app.get('/grid',    (req, res) => res.sendFile(path.join(__dirname, 'public', 'SobkoLab14-2.htm')));

app.listen(PORT, () => {
  console.log(`Сервер: http://localhost:${PORT}`);
  console.log('  /layout  - Завдання 1 (Bootstrap layout)');
  console.log('  /grid    - Завдання 2 (Bootstrap grid)');
});
