const express = require('express');
const mysql = require('mysql2');
const app = express();

// Configuración de la conexión a XAMPP
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '', // Por defecto en XAMPP está vacío
    database: 'db_darwin' // El nombre que vi en tu imagen
});

db.connect((err) => {
    if (err) throw err;
    console.log('✅ Conectado a la base de datos MySQL');
});

app.use(express.urlencoded({ extended: true }));

// Ruta para ver la página
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/index.html');
});

app.listen(3000, () => {
    console.log('🚀 Servidor corriendo en http://localhost:3000');
});