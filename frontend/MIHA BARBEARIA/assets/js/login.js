// ===============================
// 🔐 LOGIN DE USUÁRIO
// ===============================

document.getElementById("formLogin").addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const senha = document.getElementById("senha").value.trim();
  const msg = document.getElementById("mensagem");

  if (!email || !senha) {
    msg.textContent = "⚠️ Preencha todos os campos.";
    msg.style.color = "red";
    return;
  }

  try {
    const resposta = await fetch("https://localhost:7088/api/Login/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, senha })
    });

    if (resposta.ok) {
      const usuario = await resposta.json();

      localStorage.setItem("usuarioLogado", JSON.stringify(usuario));

      msg.textContent = "✅ Login realizado com sucesso!";
      msg.style.color = "limegreen";

      setTimeout(() => {
        window.location.href = "servicos.html";
      }, 2000);
    } else if (resposta.status === 401) {
      msg.textContent = "❌ E-mail ou senha incorretos.";
      msg.style.color = "red";
    } else {
      msg.textContent = "⚠️ Erro ao tentar login. Tente novamente.";
      msg.style.color = "red";
    }
  } catch (erro) {
    console.error("Erro ao conectar com a API:", erro);
    msg.textContent = "🚨 Erro de conexão com o servidor.";
    msg.style.color = "red";
  }
});
