const API_URL = "https://68bed4709c70953d96edc4ad.mockapi.io/api/alunos";
const lista = document.getElementById("contatos");
const form = document.getElementById("formAdicionar");
const nomeInput = document.getElementById("nome");
const cidadeInput = document.getElementById("cidade");
const telefoneInput = document.getElementById("telefone");
const fotoUrlInput = document.getElementById("fotoUrl");

// Função para buscar contatos
async function carregarContatos() {
  lista.innerHTML = "<li>Carregando...</li>";
  try {
    const res = await fetch(API_URL);
    const contatos = await res.json();

    lista.innerHTML = "";
    contatos.forEach(c => {
      const li = document.createElement("li");
      
      const img = document.createElement("img");
      img.src = c.fotoUrl;
      img.alt = `Foto de ${c.nome}`;
      img.style.width = '50px';
      img.style.height = '50px';
      img.style.borderRadius = '50%';
      img.style.marginRight = '10px';

      const texto = document.createElement("span");
      texto.textContent = `${c.nome} - ${c.cidade} - ${c.telefone}`;

      li.appendChild(img);
      li.appendChild(texto);
      
      lista.appendChild(li);
    });
  } catch (erro) {
    lista.innerHTML = "<li>Erro ao carregar contatos</li>";
  }
}

// Função para adicionar contato
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const novoContato = {
    nome: nomeInput.value,
    cidade: cidadeInput.value,
    telefone: telefoneInput.value,
    fotoUrl: fotoUrlInput.value
  };

  try {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(novoContato)
    });

    nomeInput.value = "";
    cidadeInput.value = "";
    telefoneInput.value = "";
    fotoUrlInput.value = "";
    carregarContatos(); // recarrega a lista
  } catch (erro) {
    alert("Erro ao salvar contato");
  }
});

// Inicializa a lista
carregarContatos();