// =========================================================
// CADASTRO.JS — Cria a conta no Supabase (usado em cadastro.html)
// =========================================================

const formCadastro = document.querySelector("#form-cadastro");
const avisoCadastro = document.querySelector("#form-aviso");
const botaoCadastrar = document.querySelector("#btn-cadastrar");

// Função para mostrar avisos: recebe o texto e se é erro (true) ou não (false)
function mostrarAviso(texto, ehErro) {
    avisoCadastro.textContent = texto;

    if (ehErro) {
        avisoCadastro.classList.add("erro");    // vermelho
    } else {
        avisoCadastro.classList.remove("erro"); // verde
    }
}

formCadastro.addEventListener("submit", async function (evento) {
    evento.preventDefault();

    // .trim() tira espaços sobrando no começo e no fim
    const nome = document.querySelector("#nome").value.trim();
    const email = document.querySelector("#email").value.trim();
    const genero = document.querySelector("#genero").value;
    const senha = document.querySelector("#senha").value;
    const confirmarSenha = document.querySelector("#confirmar").value;

    // Confere se as senhas são iguais ("!==" = "é diferente de")
    if (senha !== confirmarSenha) {
        mostrarAviso("As senhas não são iguais. Confira e tente de novo.", true);
        return;
    }

    botaoCadastrar.disabled = true;
    botaoCadastrar.textContent = "Criando conta...";
    mostrarAviso("", false);

    // Cria a conta. Em options.data guardamos informações extras (nome e gênero)
    const { data, error } = await supabaseClient.auth.signUp({
        email: email,
        password: senha,
        options: {
            data: {
                nome: nome,
                genero: genero
            }
        }
    });

    botaoCadastrar.disabled = false;
    botaoCadastrar.textContent = "Criar conta";

    if (error) {
        if (error.message.includes("already registered")) {
            mostrarAviso("Este e-mail já está cadastrado. Tente fazer login.", true);
        } else {
            mostrarAviso("Não foi possível criar a conta: " + error.message, true);
        }
        return;
    }

    // Dois casos:
    //  a) confirmação de e-mail DESLIGADA no Supabase: já entra logado (data.session existe)
    //  b) confirmação LIGADA: a pessoa precisa clicar no link enviado por e-mail
    if (data.session) {
        window.location.href = "dashboard.html";
    } else {
        mostrarAviso("Conta criada! Confira seu e-mail para confirmar o cadastro e depois faça login.", false);
        formCadastro.reset();
    }
});