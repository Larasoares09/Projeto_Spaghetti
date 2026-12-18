
const formcadastro = document.getElementById("FormCadastro");
const mensagem = document.getElementById("mensagemCadastro");

// URL da requisição API
const API_URL = "http://localhost:3000";

if (formcadastro) {
    formcadastro.addEventListener("submit", async function(evento) {
        evento.preventDefault();

        const nome = document.getElementById("nomeCadastro").value;
        const email = document.getElementById("emailCadastro").value;
        const senha = document.getElementById("senhaCadastro").value;
        const confirmarsenha = document.getElementById("confirmarSenhaCadastro").value;

        console.log(nome, email, senha);

        // Limpa a mensagem
        mensagem.textContent = "";

        // Validação dos campos vazios
        if (!nome || !email || !senha || !confirmarsenha) {
            mensagem.textContent = "Preencha todos os campos!";
            return;
        }

        // Validação das senhas
        if (senha !== confirmarsenha) {
            mensagem.textContent = "As senhas não são iguais!";
            return;
        }

        try {
            // Enviar os dados para o servidor
            const resposta = await fetch(`${API_URL}/cadastro`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ nome, email, senha })
            });

            // Lê a resposta como objeto JS
            const dados = await resposta.json();

            // Exibe mensagem de sucesso ou erro
            mensagem.textContent = dados.mensagem || dados.erro;

            // Se der certo, limpa o formulário
            if (resposta.ok) {
                formcadastro.reset();
            }

        } catch (erro) {
            console.log(erro);
            mensagem.textContent = "Erro ao conectar com o servidor!";
        }
    });
}


// LOGIN
const formLogin = document.getElementById("formLogin");

if (formLogin) {
    // Escuta o envio do formulário
    formLogin.addEventListener("submit", async function(event) {
        event.preventDefault();

        // Lê o que o usuário digitou
        const email = document.getElementById("emailLogin").value;
        const senha = document.getElementById("senhaLogin").value;
        const mensagem = document.getElementById("mensagemLogin");

        // Validação dos campos
        if (!email || !senha) {
            mensagem.textContent = "Preencha e-mail e senha!";
            return;
        }

        try {
            // Envia os dados para o servidor via POST
            const resposta = await fetch(`${API_URL}/login`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                credentials: "include",
                body: JSON.stringify({ email, senha })
            });

            // Lê a resposta do servidor
            const dados = await resposta.json();

            // Exibe mensagem de sucesso ou erro
            mensagem.textContent = dados.mensagem || dados.erro;

            // Login realizado com sucesso
            if (resposta.ok) {
                window.location.href = "../PAGES/cardápio.html";
            }

        } catch (erro) {
            console.log(erro);
            mensagem.textContent = "Erro ao conectar com o servidor!";
        }
    });
}

            
 
