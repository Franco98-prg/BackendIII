const express = require('express');
const adoptionRouter = require('./routes/adoption.router');

const app = express();

app.use(express.json());

// Conectamos nuestro router
app.use('/api/adoptions', adoptionRouter);

// Solo iniciamos el servidor si NO estamos ejecutando tests
// Esto es vital para que Mocha y Supertest no se queden "colgados"
if (require.main === module) {
    const PORT = 8080;
    app.listen(PORT, () => {
        console.log(`Servidor de adopciones escuchando en el puerto ${PORT}`);
    });
}

// Exportamos la app para los tests
module.exports = app;