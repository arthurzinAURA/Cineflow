
 // =========================================================
// CADASTRO.JS — Cria a conta no Supabase (usado em cadastro.html)
// =========================================================

const formCadastro = document.querySelector("#form-cadastro");
const avisoCadastro = document.querySelector("#form-aviso");
const botaoCadastrar = document.querySelector("#btn-cadastrar");

// Função para mostrar avisos
function mostrarAviso(texto, ehErro) {
    avisoCadastro.textContent = texto;

    if (ehErro) {
        avisoCadastro.classList.add("erro");
    } else {
        avisoCadastro.classList.remove("erro");
    }
}

formCadastro.addEventListener("submit", async function (evento) {
    evento.preventDefault();

    const nome = document.querySelector("#nome").value.trim();
    const email = document.querySelector("#email").value.trim();
    const genero = document.querySelector("#genero").value;
    const senha = document.querySelector("#senha").value;
    const confirmarSenha = document.querySelector("#confirmar").value;

    // Confere se as senhas são iguais
    if (senha !== confirmarSenha) {
        mostrarAviso("As senhas não são iguais. Confira e tente de novo.", true);
        return;
    }

    botaoCadastrar.disabled = true;
    botaoCadastrar.textContent = "Criando conta...";
    mostrarAviso("", false);

    try {
        // Cria a conta no Supabase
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

        // Mostra o resultado para diagnóstico
        console.log("RESPOSTA DO SUPABASE:", data);
        console.log("ERRO DO SUPABASE:", error);

        if (error) {
            if (error.message.includes("already registered")) {
                mostrarAviso("Este e-mail já está cadastrado. Tente fazer login.", true);
            } else {
                mostrarAviso("Não foi possível criar a conta: " + error.message, true);
            }
            return;
        }

        // Verifica se o usuário já entrou automaticamente
        if (data.session) {
            mostrarAviso("Conta criada com sucesso! Entrando...", false);
            window.location.href = "dashboard.html";
        } else {
            mostrarAviso(
                "Conta criada! Confira seu e-mail para confirmar o cadastro e depois faça login.",
                false
            );
            formCadastro.reset();
        }

    } catch (erro) {
        console.error("ERRO INESPERADO:", erro);
        mostrarAviso("Erro ao conectar com o Supabase: " + erro.message, true);

    } finally {
        botaoCadastrar.disabled = false;
        botaoCadastrar.textContent = "Criar conta";
    }
});
