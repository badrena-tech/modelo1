// ==============================
// IMPORTA MÓDULOS
// ==============================
const express = require("express");
const sqlite3 = require("sqlite3").verbose();
const bodyParser = require("body-parser");
const path = require("path");

// ==============================
// CONFIGURA SERVIDOR
// ==============================
const app = express();
const PORT = 3000;

// SERVE ARQUIVOS HTML DA RAIZ
app.use(express.static(__dirname));

// HABILITA LEITURA DOS FORMULÁRIOS
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// ==============================
// BANCO DE DADOS SQLITE
// ==============================
const db = new sqlite3.Database("contatos.db");

// cria tabela se não existir
db.run(`
  CREATE TABLE IF NOT EXISTS contatos (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT,
    email TEXT,
    mensagem TEXT,
    data_envio TEXT
  )
`);

// ==============================
// ROTA DA API /api/contato
// ==============================
app.post("/api/contato", (req, res) => {
  const { nome, email, mensagem } = req.body;
  const data_envio = new Date().toISOString();

  const sql = `
    INSERT INTO contatos (nome, email, mensagem, data_envio)
    VALUES (?, ?, ?, ?)
  `;

  db.run(sql, [nome, email, mensagem, data_envio], function (err) {
    if (err) {
      console.error("Erro ao salvar no banco:", err);
      return res.send("Erro ao enviar o formulário.");
    }

    console.log("📌 Registro salvo com ID:", this.lastID);

    // redireciona APÓS salvar
    return res.redirect("/sobre.html");
  });
});

// ==============================
// INICIA O SERVIDOR
// ==============================
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
