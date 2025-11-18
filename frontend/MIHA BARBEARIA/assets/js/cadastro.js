// ===============================
// 📘 CADASTRO DE USUÁRIO
// ===============================

// Pegando o formulário e a área de mensagem
document.getElementById("formCadastro").addEventListener("submit", async (e) => {
  e.preventDefault(); // Impede recarregar a página

  // Pegando os valores dos inputs
  const email = document.getElementById("email").value.trim();
  const senha = document.getElementById("senha").value.trim();
  const confirmar = document.getElementById("confirmar").value.trim();
  const msg = document.getElementById("mensagem");

  // Validação básica
  if (!email || !senha || !confirmar) {
    return mostrar("⚠️ Preencha todos os campos.", "red");
  }

  if (senha !== confirmar) {
    return mostrar("⚠️ As senhas não coincidem.", "red");
  }

  // Objeto enviado à API
  const novoUsuario = { email, senha };

  try {
    const resposta = await fetch("https://localhost:7088/api/Login/cadastrar", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(novoUsuario)
    });

    // SUCESSO NO CADASTRO
    if (resposta.ok) {
      mostrar("✅ Cadastro realizado com sucesso!", "limegreen");

      // Redireciona para a tela de login
      setTimeout(() => {
        window.location.href = "entrar.html"; // <-- AQUI ESTÁ O CAMINHO CORRETO!
      }, 800); // meio segundo só para mostrar a mensagem

      return;
    }

    // ERRO DA API — tentar ler mensagem
    let texto = await resposta.text();

    try {
      const json = JSON.parse(texto);
      texto = json.message || texto;
    } catch {
      // Se não for JSON, usa o texto como veio
    }

    mostrar(`❌ Erro ao cadastrar: ${texto}`, "red");

  } catch (erro) {
    console.error("Erro ao conectar com a API:", erro);
    mostrar("🚨 Erro de conexão com o servidor.", "red");
  }
});

// Função para exibir mensagens
function mostrar(texto, cor) {
  const msg = document.getElementById("mensagem");
  msg.textContent = texto;
  msg.style.color = cor;
}
