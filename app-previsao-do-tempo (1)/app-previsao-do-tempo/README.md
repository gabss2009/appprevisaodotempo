# 🌤️ Previsão do Tempo

Aplicativo em **React Native (Expo)** que consulta a previsão do tempo de qualquer cidade usando a API gratuita **[Open-Meteo](https://open-meteo.com)**.

## Funcionalidades

- Busca pelo nome da cidade (ex.: *Campinas*, *Salvador*, *Lisboa*)
- Clima de agora: temperatura, condição do tempo, sensação térmica, umidade e vento
- Previsão dos próximos 7 dias: mínima, máxima e chance de chuva
- Mensagens de erro amigáveis (campo vazio, cidade não encontrada, sem internet)
- Cache de 10 minutos e intervalo mínimo entre consultas para não sobrecarregar a API

## API utilizada

**Open-Meteo**: gratuita, sem cadastro e sem chave de acesso. O app faz duas consultas:

| Etapa | Endpoint | Para quê |
|---|---|---|
| 1 | `https://geocoding-api.open-meteo.com/v1/search` | Transforma o nome da cidade em latitude e longitude |
| 2 | `https://api.open-meteo.com/v1/forecast` | Busca o clima atual e a previsão para essas coordenadas |

## Estrutura do projeto

```
├── App.js            → arquivo principal: tela, estados e eventos
├── rsc/
│   ├── funcoes.js    → funções: validação, cache, consultas à API e tratamento dos dados
│   └── estilo.js     → estilos da tela (StyleSheet)
├── assets/           → ícones do app
├── app.json          → configurações do Expo
├── index.js          → ponto de entrada (registra o App)
└── package.json      → dependências do projeto
```

O `App.js` só cuida da tela. Toda a lógica de acesso à API fica em `rsc/funcoes.js` e toda a aparência fica em `rsc/estilo.js`.

## Como funciona

1. O usuário digita a cidade e toca em **Ver previsão**.
2. O `App.js` chama a função `buscarPrevisao()` do arquivo `rsc/funcoes.js`.
3. A função valida o texto digitado, confere o cache e o intervalo entre consultas.
4. Consulta a API de geocodificação para descobrir a latitude e a longitude da cidade.
5. Consulta a API de previsão com essas coordenadas.
6. Converte o código do tempo (padrão WMO) em texto e emoji e devolve tudo organizado.
7. O `App.js` mostra o card com o clima de agora e uma `FlatList` com os próximos 7 dias.

## Como executar

**No celular (Expo Go)**

```bash
npm install
npx expo start
```

Depois é só escanear o QR Code com o app **Expo Go** (Android ou iPhone).

**No navegador**

```bash
npm install
npm run web
```

## Tecnologias

- React Native + Expo
- JavaScript (`fetch`, `async/await`, `try/catch`)
- Hooks do React (`useState`)
- API Open-Meteo

---

Dados meteorológicos fornecidos por [Open-Meteo.com](https://open-meteo.com) (licença CC BY 4.0).
