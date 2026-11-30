import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  Keyboard,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';

// Funções e estilo ficam separados do arquivo principal
import { buscarPrevisao } from './rsc/funcoes';
import styles from './rsc/estilo';

export default function App() {
  const [cidade, setCidade] = useState('');
  const [previsao, setPrevisao] = useState(null);
  const [carregando, setCarregando] = useState(false);
  const [mensagem, setMensagem] = useState('');

  // Executada ao tocar no botão (ou em "buscar" no teclado)
  async function pesquisar() {
    if (carregando) return;

    Keyboard.dismiss();

    setMensagem('');
    setPrevisao(null);
    setCarregando(true);

    try {
      const dados = await buscarPrevisao(cidade);
      setPrevisao(dados);
    } catch (erro) {
      setMensagem(erro.message);
    } finally {
      setCarregando(false);
    }
  }

  // Desenha cada linha da lista de próximos dias
  function renderDia({ item }) {
    return (
      <View style={styles.cardDia}>
        <Text style={styles.diaNome}>{item.dia}</Text>
        <Text style={styles.diaIcone}>{item.icone}</Text>
        <Text style={styles.diaChuva}>💧 {item.chuva}</Text>
        <Text style={styles.diaTemperatura}>
          {item.minima}° / {item.maxima}°
        </Text>
      </View>
    );
  }

  // Card grande com o clima de agora (aparece em cima da lista)
  function renderClimaAtual() {
    if (!previsao) return null;

    return (
      <View>
        <View style={styles.cardAtual}>
          <Text style={styles.cidade}>{previsao.cidade}</Text>
          <Text style={styles.regiao}>{previsao.regiao}</Text>

          <Text style={styles.iconeAtual}>{previsao.icone}</Text>
          <Text style={styles.temperatura}>{previsao.temperatura}°C</Text>
          <Text style={styles.descricao}>{previsao.descricao}</Text>

          <View style={styles.detalhes}>
            <View style={styles.detalhe}>
              <Text style={styles.detalheValor}>{previsao.sensacao}°C</Text>
              <Text style={styles.detalheRotulo}>Sensação</Text>
            </View>

            <View style={styles.detalhe}>
              <Text style={styles.detalheValor}>{previsao.umidade}%</Text>
              <Text style={styles.detalheRotulo}>Umidade</Text>
            </View>

            <View style={styles.detalhe}>
              <Text style={styles.detalheValor}>{previsao.vento} km/h</Text>
              <Text style={styles.detalheRotulo}>Vento</Text>
            </View>
          </View>
        </View>

        <Text style={styles.resultadoTitulo}>Próximos 7 dias</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <View style={styles.header}>
        <Text style={styles.titulo}>Previsão do Tempo</Text>
        <Text style={styles.subtitulo}>
          Veja o clima de qualquer cidade do mundo.
        </Text>
      </View>

      <View style={styles.conteudo}>
        <Text style={styles.label}>Cidade</Text>

        <TextInput
          style={styles.input}
          placeholder="Ex: Campinas"
          placeholderTextColor="#94A3B8"
          value={cidade}
          onChangeText={setCidade}
          autoCapitalize="words"
          returnKeyType="search"
          onSubmitEditing={pesquisar}
        />

        <TouchableOpacity
          style={[styles.botao, carregando && styles.botaoDesabilitado]}
          onPress={pesquisar}
          disabled={carregando}
        >
          {carregando ? (
            <ActivityIndicator color="#1E1B4B" />
          ) : (
            <Text style={styles.textoBotao}>Ver previsão</Text>
          )}
        </TouchableOpacity>

        {mensagem !== '' && <Text style={styles.mensagem}>{mensagem}</Text>}

        <FlatList
          style={styles.lista}
          data={previsao ? previsao.dias : []}
          keyExtractor={(item) => item.data}
          renderItem={renderDia}
          ListHeaderComponent={renderClimaAtual()}
          ListEmptyComponent={
            !carregando && mensagem === '' ? (
              <Text style={styles.vazio}>
                Digite o nome de uma cidade para ver a previsão.
              </Text>
            ) : null
          }
          ListFooterComponent={
            previsao ? (
              <Text style={styles.creditos}>Dados: Open-Meteo.com</Text>
            ) : null
          }
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        />
      </View>
    </View>
  );
}
