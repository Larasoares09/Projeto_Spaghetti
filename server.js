// 1 - Importa o Express - ele CRIA e GERENCIA o nosso SERVIDOR
const express = require("express");

// 2 - Importa o CORS - permite que o navegador "converse com o servidor"
const cors = require("cors");

// 3 - Importa a conexão com o banco de dados
const db = require("./db.js");

// 4 - Importar o session que permite gerenciar sessões de usuario
const session = require("express-session")

// 5 - Importa o bcryptsjs - para criptografar e comparar senhas
const bcrypt = require("bcryptjs")

// 6 - Cria o SERVIDOR  (como ligar um PC)
const APP = express();

// 7 - Ativa o CORS  - libera a comunicação 
//      entre front-end e back-end
APP.use(cors());

// 8 - Ativa o leitor de JSON 
//   - permite entender os dados recebidos
// sem isso, o servidor não consegue ler o que o form envia
APP.use(express.json());

// 9 - Define a rota do tipo POST "/contato"
// Quando o form enviar dados para /contato, 
// essa função executa 
APP.post("/contato", async (req, res) => {
   try {
      const { nome, email, mensagem } = req.body;
      // Valida os campos e evita textos apenas com espaços
      if (typeof nome !== "string" || typeof email !== "string" ||
         typeof mensagem !== "string" || !nome.trim() ||
         !email.trim() || !mensagem.trim()) {
         return res.status(400).json({ erro: "Preencha todos os campos!" });
      }
      // Insere os dados no banco de dados
      await db.execute(
         "INSERT INTO tb_contatos(nome,email,mensagem) VALUES(?,?,?)",
         [nome, email, mensagem]
      );
      res.status(201).json({ mensagem: "Mensagem enviada com sucesso!" });
   } catch (erro) {
      console.error(erro);
      res.status(500).json({ erro: "Erro ao enviar mensagem!" });
   }
});

// 2 - Define a rota POST "/cadastro"
// aponta para cadastro.html
APP.post("/cadastro", async (req, res) => {
   try {
      //const nome = req.body.nome
      //const email = req.body.email
      //const senha = req.body.senha

      const { nome, email, senha } = req.body // forma destruturada JS

      if (!nome || !email || !senha) {
         return res.status(400).json({ erro: "preencha todos os campos" })
      }

      // Certifique-se de que db foi criado com mysql2/promise
      const [rows] = await db.execute("SELECT id FROM tb_usuarios WHERE email=?", [email]);

      // Corrigido "length" (antes estava "lenght")
      if (rows.length > 0) {
         return res.status(409).json({ erro: "E-mail ja cadastrado" });
      }

      //Criptografia a senha e guarda dentro da variável
      const senhaHash = await bcrypt.hash(senha, 10);
      // gera o hash da senha com custo 10(mais seguro)

      await db.execute("INSERT INTO tb_usuarios(nome,email,senha) VALUES (?,?,?)"[nome, email, senhaHash]),
      // substitui os ? pelos valores reais vindo do form

      res.status(201).json({ mensagem: "Cadastro realizado com sucesso" })
      // retorna 201(criado com sucesso)

   } catch (erro) {
      //Retorna 500 se o servidor não conseguir cadastrar
      console.error(erro); // aparece no terminal pro dev
      res.status(500).json({ erro: "Erro ao cadastrar usuario!" })
   }

})

// 3 - Define a rota POST "/Login"
// aponta para login.html
APP.post("/login", async (req, res) => {
   try {
      const email = req.body.email
      const senha = req.body.senha

      if (!email || !senha) {
         return res.status(400)
            .json({ mensagem: "Preencha todos os campos" })
      }

      // Cria um array[rows] e
      // guardo dentro o resultado do select
      const [rows] =
         await db.execute("SELECT id,nome,email,senha FROM tb_usuario WHERE email=?",[email])
      // Busca se o email existe no banco e retorna o ID

      if (rows.lenght == 0) {
         // retorna 401 se nao achar o usuario com esse email
         return res.status(401).json({ erro: "usuario nao encontrado" });

      }

      const usuario = rows[0]
      // pega primeiro(e unico) resultado da consulta SQL

      // descriptografar a senha e guarda dentro de uma variavel
      const senhaCorreta = await bcryppt.compare(senha, usuario.senha)
      // compara a senha digitada no form com a senha hash salva no banco

      if (!senhaCorreta) {
         // senha hash for diferente da senha digitada = false
         return res.status(401).json({ erro: "senha invalida" });

      }

      req.session.usuario = {
         // cria a sessao do servidor
         // com os dados do usuario
         id: usuario.id, // id interno do usuario
         nome: usuario.nome, // nome para exibir na interface
         email: usuario.email // email para referencia futura

      }

      res.status(200).json({ mensagem: "Login realizado com sucesso!" })
      // status 200 -> sucesso!
   } catch (erro) {
      console.error(erro); // aparece no terminal
      res.status(500).json({ erro: "Erro ao fazer login" })
   }

})

// 9 - Inicia o servidor na porta 3000
// Depois disso, o servidor fica "ouvindo" por novas mensagens
APP.listen(3000, () => {
   console.log("Sevidor rodando em http://localhost:3000");
});