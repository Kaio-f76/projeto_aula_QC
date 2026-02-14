import express from "express";
import cors from "cors";
import path from "path";
import userRoutes from "./routes/userRoutes";
import { initDb } from "./database";

const app = express();
const PORT = 3001;

initDb().then(() => console.log("Banco de dados inicializado"));

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "../public")));

app.use("/api/users", userRoutes);

app.get("/hello", (req, res) => res.send("Hello World!"));

//app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
if (process.env.NODE_ENV !== "test") {
    app.listen(PORT, () => console.log(`Servidor rodando em http://localhost:${PORT}`));
}
export default app;
