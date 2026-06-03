const inputText = document.getElementById("inputText");

const vogais = document.getElementById("vogais");
const consoantes = document.getElementById("consoantes");
const palavras = document.getElementById("palavras");
const caracteres = document.getElementById("caracteres");
const espacos = document.getElementById("espacos");

const btnLimpar = document.querySelector("#btnLimpar");


inputText.addEventListener("input", contarTexto);
btnLimpar.addEventListener("click", limparResultados);


// Função para contar vogais, consoantes, palavras, caracteres e espaços
function contarTexto() {
  const texto = inputText.value;

  const totalVogais =
    texto.match(/[aeiouáàâãéêíóôõú]/gi)?.length || 0;

  const totalConsoantes =
    texto.match(/[bcdfghjklmnpqrstvwxyz]/gi)?.length || 0;

  const totalPalavras =
    texto.trim() === ""
      ? 0
      : texto.trim().split(/\s+/).length;

  const totalCaracteres = texto.length;

  const totalEspacos =
    texto.match(/\s/g)?.length || 0;

  vogais.textContent = totalVogais;
  consoantes.textContent = totalConsoantes;
  palavras.textContent = totalPalavras;
  caracteres.textContent = totalCaracteres;
  espacos.textContent = totalEspacos;
}

// Função para limpar os resultados
function limparResultados() {
    inputText.value = "";
    contarTexto();
    inputText.focus();
}