const express = require("express");
const bodyParser = require("body-parser");
const connectDB = require("./config/db.config");

const postRoutes = require("./routes/post.routes");

const app = express();
const PORT = 8000;

app.use(bodyParser.json());

// Conexión a Mongo en memoria
connectDB();

// Rutas
app.use("/api/posts", postRoutes);

// Iniciar servidor
app.listen(PORT, () => {
  console.log(` Servidor corriendo en http://localhost:${PORT}`);
});
