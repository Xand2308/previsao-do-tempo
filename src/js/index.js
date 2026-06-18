const chaveDaApi = "7c84e0ddac4b4420846181032261806";
const botaoDeBusca = document.querySelector(".btn-busca");

botaoDeBusca.addEventListener("click", async () => {
  const cidade = document.getElementById("input-busca").value;

  if (!cidade) return;

  const dados = await buscarDadosDaCidade(cidade);

  if (dados) preencherDadosNaTela(dados, cidade);
});

async function buscarDadosDaCidade(cidade) {
  const apiUrl = `https://api.weatherapi.com/v1/current.json?key=${chaveDaApi}&q=${cidade}&aqi=no&lang=pt`;

  const resposta = await fetch(apiUrl);

  if (resposta.status !== 200) return;

  const dados = resposta.json();

  return dados;
}

// Função para mapear condição climática para classe CSS
function obterClasseClima(condicao) {
  const condicaoMinuscula = condicao.toLowerCase();

  if (
    condicaoMinuscula.includes("ensolarado") ||
    condicaoMinuscula.includes("limpo") ||
    condicaoMinuscula.includes("sunny")
  ) {
    return "clima-ensolarado";
  } else if (
    condicaoMinuscula.includes("nublado") ||
    condicaoMinuscula.includes("cloudy") ||
    condicaoMinuscula.includes("parcialmente")
  ) {
    return "clima-nublado";
  } else if (
    condicaoMinuscula.includes("chuva") ||
    condicaoMinuscula.includes("chuvoso") ||
    condicaoMinuscula.includes("rainy") ||
    condicaoMinuscula.includes("rain")
  ) {
    return "clima-chuvoso";
  } else if (
    condicaoMinuscula.includes("neve") ||
    condicaoMinuscula.includes("snowy") ||
    condicaoMinuscula.includes("snow")
  ) {
    return "clima-neve";
  } else if (
    condicaoMinuscula.includes("trovoada") ||
    condicaoMinuscula.includes("tempestade") ||
    condicaoMinuscula.includes("thunderstorm") ||
    condicaoMinuscula.includes("thunder")
  ) {
    return "clima-trovoada";
  }

  // Padrão: nublado
  return "clima-nublado";
}

// Função para aplicar o tema de clima
function aplicarTemaClima(condicao) {
  const body = document.body;
  const classesClima = [
    "clima-ensolarado",
    "clima-nublado",
    "clima-chuvoso",
    "clima-neve",
    "clima-trovoada",
  ];

  // Remove todas as classes de clima
  classesClima.forEach((classe) => body.classList.remove(classe));

  // Adiciona a classe apropriada
  const novaClasse = obterClasseClima(condicao);
  body.classList.add(novaClasse);
}

function preencherDadosNaTela(dados, cidade) {
  const temperatura = dados.current.temp_c;

  const condicao = dados.current.condition.text;

  const humidade = dados.current.humidity;

  const velocidadeDoVento = dados.current.wind_kph;

  const iconeCondicao = dados.current.condition.icon;

  document.getElementById("cidade").textContent = cidade;

  document.getElementById("temperatura").textContent = `${temperatura} °C`;

  document.getElementById("condicao").textContent = condicao;

  document.getElementById("humidade").textContent = `${humidade}%`;

  document.getElementById("velocidade-do-vento").textContent =
    `${velocidadeDoVento}km/h`;

  document.getElementById("icone-condicao").setAttribute("src", iconeCondicao);

  // Aplica o tema de clima
  aplicarTemaClima(condicao);
}
