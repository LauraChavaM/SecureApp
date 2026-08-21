const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const { execFile } = require('child_process');
const bcrypt = require('bcrypt');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json());
app.use(cors());

const db = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || 'root',
  database: process.env.DB_NAME || 'vulnapp',
});

app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;

  const query = 'SELECT * FROM users WHERE username = ?'; //aca se arregla la vuln
  db.query(query, [username], async (err, results) => {
    if (err) {
      console.error('Error en login:', err.message);
      return res.status(500).json({ error: 'Error interno del servidor' });
    }

    if (results.length === 0) {
      return res.status(401).json({ success: false, message: 'Credenciales inválidas' });
    }

    const user = results[0];
    const match = await bcrypt.compare(password, user.password);

    if (!match) {
      return res.status(401).json({ success: false, message: 'Credenciales inválidas' });
    }

    return res.json({
      success: true,
      message: 'Login exitoso',
      user: { id: user.id, username: user.username, is_admin: user.is_admin },
    });
  });
});

app.post('/api/ping', (req, res) => {
  const { host } = req.body;

  if (!host) {
    return res.status(400).json({ error: 'Host requerido' });
  }

  // Solo se permiten hostnames/IPs válidos: letras, números, puntos y guiones
  // Esto bloquea cualquier metacarácter de shell (;, |, &, $, backticks, etc.)
  const hostPattern = /^[a-zA-Z0-9.-]+$/;
  if (!hostPattern.test(host)) {
    return res.status(400).json({ success: false, output: 'Host inválido' });
  }

  // execFile (sin shell) en vez de exec: los argumentos se pasan como array,
  // así el sistema operativo nunca los interpreta como comandos de shell.
  execFile('ping', ['-c', '1', host], { timeout: 5000 }, (err, stdout, stderr) => {
    if (err && !stdout) {
      return res.status(200).json({
        success: false,
        output: stderr || 'No se pudo alcanzar el host',
      });
    }

    return res.json({
      success: true,
      output: stdout,
    });
  });
});

app.get('/api/logs', (req, res) => {
  const { file } = req.query;

  if (!file) {
    return res.status(400).json({ error: 'Archivo requerido' });
  }

  // path.basename() se queda solo con el nombre del archivo y descarta
  // cualquier componente de ruta (../, /, etc.). Si lo que mandó el
  // usuario no sobrevive intacto a ese recorte, es que traía una ruta.
  const safeName = path.basename(file);
  if (safeName !== file) {
    return res.status(400).json({ error: 'Nombre de archivo inválido' });
  }

  const logsDir = path.join(__dirname, 'logs');
  const logPath = path.join(logsDir, safeName);

  // Defensa adicional: confirmar que la ruta resuelta sigue dentro de logsDir
  if (!logPath.startsWith(logsDir + path.sep)) {
    return res.status(400).json({ error: 'Ruta inválida' });
  }

  fs.readFile(logPath, 'utf8', (err, data) => {
    if (err) {
      return res.status(404).json({ error: 'Archivo no encontrado' });
    }
    return res.json({ file: safeName, content: data });
  });
});

app.get('/', (req, res) => {
  res.json({ message: 'App backend corriendo.' });
});

app.listen(4000, () => {
  console.log('Backend corriendo en http://localhost:4000');
});
