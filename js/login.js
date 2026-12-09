// =========================================================
// LOGIN.JS — Faz o login no Supabase (usado em login.html)
// =========================================================

const formLogin = document.querySelector("#form-login");
const avisoLogin = document.querySelector("#form-aviso");
const botaoEntrar = document.querySelector("#btn-entrar");

// "async" + "await": a função espera a resposta do Supabase
formLogin.addEventListener("submit", async function (evento) {
    evento.preventDefault();

    const email = document.querySelector("#email").value.trim();
    const senha = document.querySelector("#senha").value;

    // Desliga o botão enquanto espera a resposta
    botaoEntrar.disabled = true;
    botaoEntrar.textContent = "Entrando...";
    avisoLogin.textContent = "";
    avisoLogin.classList.remove("erro");

    // Quem confere a senha é o Supabase: ela nunca fica no nosso código
    const { error } = await supabaseClient.auth.signInWithPassword({
        email: email,
        password: senha
    });

    botaoEntrar.disabled = false;
    botaoEntrar.textContent = "Entrar";

    if (error) {
        if (error.message.includes("Email not confirmed")) {
            avisoLogin.textContent = "Confirme seu e-mail antes de entrar (veja sua caixa de entrada).";
        } else {
            avisoLogin.textContent = "E-mail ou senha incorretos.";
        }
        avisoLogin.classList.add("erro"); // aviso vermelho
        return;
    }

    // Deu certo: o Supabase guarda o login no navegador
    window.location.href = "dashboard.html";
});