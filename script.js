// 1. CAPTURA DOS ELEMENTOS DO DOM
const form = document.getElementById('formulario-personagem');
const campoNome = document.getElementById('campo-nome');
const botaoBuscar = document.getElementById('botao-buscar');
const mensagemStatus = document.getElementById('mensagem-status');
const campoGenero = document.getElementById('campo-genero');
const campoKi = document.getElementById('campo-ki');
const campoMaxKi = document.getElementById('campo-maxki');
const campoRaca = document.getElementById('campo-race');
const campoAfiliacao = document.getElementById('campo-afiliacao');
const imagemPersonagem = document.getElementById('imagem-personagem');

// 2. ESCUTA DO EVENTO DE SUBMISSÃO (CLIQUE NO BOTÃO OU ENTER NO CAMPO)
form.addEventListener('submit', async (evento) => {
  evento.preventDefault(); // Impede o recarregamento automático da página

  mensagemStatus.textContent = '';
  mensagemStatus.className = 'mensagem';

  const nome = campoNome.value.trim();
  const url = `https://dragonball-api.com/api/characters?name=${encodeURIComponent(nome)}`;

  try {
    exibirMensagem('Consultando personagem nos servidores...', 'carregando');
    botaoBuscar.disabled = true;

    // 1º await: aguarda o servidor da Dragon Ball API responder o cabeçalho HTTP
    const resposta = await fetch(url);

    // 2º await: converte o JSON bruto em um objeto JavaScript navegável
    const dados = await resposta.json();

    // Com filtro por nome, a API costuma devolver uma lista de personagens
    const personagem = Array.isArray(dados) ? dados[0] : dados.items?.[0];

    // Checagem defensiva: lista vazia ou resposta HTTP com erro
    if (!resposta.ok || !personagem) {
      exibirMensagem('Personagem não encontrado.', 'erro');
      limparCampos();
      return;
    }

    // Preenchimento dos dados retornados nos campos do formulário
    campoGenero.value = personagem.gender;
    campoKi.value = personagem.ki;
    campoMaxKi.value = personagem.maxKi;
    campoRaca.value = personagem.race;
    campoAfiliacao.value = personagem.affiliation;
    mensagemStatus.textContent = '';
    imagemPersonagem.src = personagem.image;
    imagemPersonagem.alt = personagem.name;
    imagemPersonagem.classList.add('visivel');

  } catch (erro) {
    console.error('Falha de conexão com a API:', erro);
    exibirMensagem('Falha de conexão ao buscar o personagem. Verifique sua rede.', 'erro');
    limparCampos();
  } finally {
    botaoBuscar.disabled = false;
  }
});

function limparCampos() {
  campoGenero.value = '';
  campoKi.value = '';
  campoMaxKi.value = '';
  campoRaca.value = '';
  campoAfiliacao.value = '';
  imagemPersonagem.removeAttribute('src');
  imagemPersonagem.classList.remove('visivel');
}

function exibirMensagem(texto, tipo) {
  mensagemStatus.textContent = texto;
  mensagemStatus.className = `mensagem ${tipo}`;
}