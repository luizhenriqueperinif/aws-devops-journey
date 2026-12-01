const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/health", (req, res) => {
    res.json({ status: "ok"});
});

app.get("/", (req, res) => {
    res.json({ Futuro: "Aws DevOps"});
});    

app.listen(PORT, () => {
    console.log(`API rodando na porta ${PORT}`);
});

