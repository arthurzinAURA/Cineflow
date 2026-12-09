// DASHBOARD.JS — Tela inicial do usuário logado (dashboard.html)
// =========================================================

const campoNome = document.querySelector("#nome-usuario");
const campoNomeTopo = document.querySelector("#nome-topo");
const campoEmail = document.querySelector("#email-usuario");
const campoGenero = document.querySelector("#genero-usuario");
const botaoSair = document.querySelector("#btn-sair");

// Protege a página e mostra os dados de quem está logado
async function carregarDashboard() {

    // Pergunta ao Supabase: "quem está logado agora?"
    const { data } = await supabaseClient.auth.getUser();
    const usuario = data.user;

    // Ninguém logado? Volta para o login
    if (!usuario) {
        window.location.href = "login.html";
        return;
    }

    // Dados salvos no cadastro ficam em "user_metadata".
    // O "||" usa o texto da direita se o da esquerda estiver vazio.
    const nome = usuario.user_metadata.nome || "Cinéfilo";
    const genero = usuario.user_metadata.genero || "Não informado";

    campoNome.textContent = nome;
    campoNomeTopo.textContent = nome;
    campoEmail.textContent = usuario.email;
    campoGenero.textContent = genero;

    // Só agora mostramos a página (ela começa escondida no CSS)
    document.body.classList.add("carregado");
}

carregarDashboard();

// Botão Sair
botaoSair.addEventListener("click", async function () {
    await supabaseClient.auth.signOut();
    window.location.href = "login.html";
});