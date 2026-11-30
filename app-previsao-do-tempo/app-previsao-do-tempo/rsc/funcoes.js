// ============================================================
// FUNÇÕES DO APP
// Aqui fica toda a parte que conversa com a API Open-Meteo
// (gratuita e sem cadastro). O App.js só chama buscarPrevisao().
// ============================================================

const URL_CIDADES = 'https://geocoding-api.open-meteo.com/v1/search';
const URL_PREVISAO = 'https://api.open-meteo.com/v1/forecast';

const cache = new Map();
const VALIDADE_CACHE = 10 * 60 * 1000; // 10 minutos (o tempo muda!)

let ultimaConsulta = 0;
const INTERVALO_MINIMO = 2000; // 2 segundos entre uma consulta e outra

// A API devolve o tempo como um número (código WMO).
// Esta tabela traduz cada número para um texto e um emoji.
const CONDICOES = {
  0: { descricao: 'Céu limpo', icone: '☀️' },
  1: { descricao: 'Poucas nuvens', icone: '🌤️' },
  2: { descricao: 'Parcialmente nublado', icone: '⛅' },
  3: { descricao: 'Nublado', icone: '☁️' },
  45: { descricao: 'Neblina', icone: '🌫️' },
  48: { descricao: 'Neblina com geada', icone: '🌫️' },
  51: { descricao: 'Garoa fraca', icone: '🌦️' },
  53: { descricao: 'Garoa', icone: '🌦️' },
  55: { descricao: 'Garoa forte', icone: '🌧️' },
  56: { descricao: 'Garoa congelante', icone: '🌧️' },
  57: { descricao: 'Garoa congelante forte', icone: '🌧️' },
  61: { descricao: 'Chuva fraca', icone: '🌦️' },
  63: { descricao: 'Chuva', icone: '🌧️' },
  65: { descricao: 'Chuva forte', icone: '🌧️' },
  66: { descricao: 'Chuva congelante', icone: '🌧️' },
  67: { descricao: 'Chuva congelante forte', icone: '🌧️' },
  71: { descricao: 'Neve fraca', icone: '🌨️' },
  73: { descricao: 'Neve', icone: '🌨️' },
  75: { descricao: 'Neve forte', icone: '❄️' },
  77: { descricao: 'Grãos de neve', icone: '🌨️' },
  80: { descricao: 'Pancadas de chuva fracas', icone: '🌦️' },
  81: { descricao: 'Pancadas de chuva', icone: '🌧️' },
  82: { descricao: 'Pancadas de chuva fortes', icone: '⛈️' },
  85: { descricao: 'Pancadas de neve', icone: '🌨️' },
  86: { descricao: 'Pancadas de neve fortes', icone: '❄️' },
  95: { descricao: 'Trovoada', icone: '⛈️' },
  96: { descricao: 'Trovoada com granizo', icone: '⛈️' },
  97: { descricao: 'Trovoada forte', icone: '⛈️' },
  99: { descricao: 'Trovoada com granizo forte', icone: '⛈️' },
};

const DIAS_DA_SEMANA = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];

// ------------------------------------------------------------
// Função principal: recebe o nome da cidade e devolve
// o clima de agora + a previsão dos próximos 7 dias.
// ------------------------------------------------------------
export async function buscarPrevisao(cidade) {
  const nome = cidade.trim();

  if (!nome) {
    throw new Error('Digite o nome de uma cidade.');
  }

  if (nome.length < 2) {
    throw new Error('Digite pelo menos 2 letras.');
  }

  const chave = nome.toLowerCase();

  // Se essa cidade foi consultada há pouco tempo, usa o resultado guardado
  const guardado = cache.get(chave);
  if (guardado && Date.now() - guardado.horario < VALIDADE_CACHE) {
    return guardado.dados;
  }

  // Evita consultas muito seguidas
  const agora = Date.now();
  if (agora - ultimaConsulta < INTERVALO_MINIMO) {
    throw new Error('Aguarde um instante antes de fazer outra consulta.');
  }
  ultimaConsulta = agora;

  // 1ª consulta: descobre a latitude e a longitude da cidade
  const local = await buscarCidade(nome);

  // 2ª consulta: busca a previsão do tempo nessas coordenadas
  const clima = await buscarClima(local.latitude, local.longitude);

  const dados = montarResultado(local, clima);
  cache.set(chave, { dados, horario: Date.now() });

  return dados;
}

// Faz a requisição e já trata os erros mais comuns
async function buscarJSON(url) {
  let resposta;

  try {
    resposta = await fetch(url);
  } catch (erro) {
    throw new Error('Sem conexão. Verifique sua internet e tente de novo.');
  }

  if (!resposta.ok) {
    throw new Error('Não foi possível acessar a API. Tente novamente.');
  }

  return resposta.json();
}

async function buscarCidade(nome) {
  const url =
    `${URL_CIDADES}?name=${encodeURIComponent(nome)}` +
    '&count=1&language=pt&format=json';

  const dados = await buscarJSON(url);

  if (!dados.results || dados.results.length === 0) {
    throw new Error('Cidade não encontrada. Confira o nome e tente de novo.');
  }

  return dados.results[0];
}

async function buscarClima(latitude, longitude) {
  const url =
    `${URL_PREVISAO}?latitude=${latitude}&longitude=${longitude}` +
    '&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m' +
    '&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max' +
    '&timezone=auto&forecast_days=7';

  const dados = await buscarJSON(url);

  if (!dados.current || !dados.daily) {
    throw new Error('Resposta inválida da API.');
  }

  return dados;
}

// Organiza os dados da API num formato fácil de mostrar na tela
function montarResultado(local, clima) {
  const atual = clima.current;
  const diario = clima.daily;
  const condicaoAtual = descreverTempo(atual.weather_code, atual.is_day === 1);

  const dias = diario.time.map((data, i) => {
    const condicao = descreverTempo(diario.weather_code[i], true);
    const chanceChuva = diario.precipitation_probability_max[i];

    return {
      data,
      dia: formatarDia(data, i),
      icone: condicao.icone,
      descricao: condicao.descricao,
      minima: Math.round(diario.temperature_2m_min[i]),
      maxima: Math.round(diario.temperature_2m_max[i]),
      chuva: chanceChuva === null ? '–' : `${chanceChuva}%`,
    };
  });

  return {
    cidade: local.name,
    regiao: [local.admin1, local.country].filter(Boolean).join(' - '),
    temperatura: Math.round(atual.temperature_2m),
    sensacao: Math.round(atual.apparent_temperature),
    umidade: atual.relative_humidity_2m,
    vento: Math.round(atual.wind_speed_10m),
    descricao: condicaoAtual.descricao,
    icone: condicaoAtual.icone,
    dias,
  };
}

function descreverTempo(codigo, ehDia) {
  const condicao = CONDICOES[codigo] || { descricao: 'Tempo indefinido', icone: '🌡️' };

  // De noite, céu limpo vira lua em vez de sol
  if (!ehDia && (codigo === 0 || codigo === 1)) {
    return { ...condicao, icone: '🌙' };
  }

  return condicao;
}

// Transforma "2026-12-03" em "Hoje", "Amanhã" ou "Qua, 03/12"
function formatarDia(dataISO, indice) {
  if (indice === 0) return 'Hoje';
  if (indice === 1) return 'Amanhã';

  const [ano, mes, dia] = dataISO.split('-').map(Number);
  const data = new Date(ano, mes - 1, dia);
  const diaFormatado = String(dia).padStart(2, '0');
  const mesFormatado = String(mes).padStart(2, '0');

  return `${DIAS_DA_SEMANA[data.getDay()]}, ${diaFormatado}/${mesFormatado}`;
}
