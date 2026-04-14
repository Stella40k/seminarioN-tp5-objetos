const express = require("express");
const path = require("path");
const app = express();
const PORT = 3000;

// Middleware para que el servidor entienda datos en formato JSON
app.use(express.json());

// Servir archivos estáticos (HTML, CSS, JS del frontend)
// Esto permite que al entrar a http://localhost:3000 se vea tu tarea
app.use(express.static(path.join(__dirname, "/")));

// RUTA PARA LA SUMA (POST)
app.post("/sumar", (req, res) => {
  // Extraemos las matrices del "cuerpo" de la petición
  const { matrizA, matrizB } = req.body;

  // Validación en el servidor (Segunda capa de seguridad)
  if (!matrizA || !matrizB) {
    return res.status(400).json({ error: "Faltan datos" });
  }

  const filas = matrizA.length;
  const columnas = matrizA[0].length;
  let resultado = [];

  // Lógica de la suma
  for (let i = 0; i < filas; i++) {
    resultado[i] = [];
    for (let j = 0; j < columnas; j++) {
      resultado[i][j] = matrizA[i][j] + matrizB[i][j];
    }
  }

  // Enviamos el resultado de vuelta al cliente
  res.json({ resultado });
});

// Arrancar el servidor
app.listen(PORT, () => {
  console.log(`Servidor Node corriendo en http://localhost:${PORT}`);
  console.log(`Usa 'npm run dev' para que Nodemon se encargue de los cambios.`);
});
