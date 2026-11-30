import { View, Text, TouchableOpacity, ScrollView } from 'react-native';

import estilos from './estilo';

export default function Sobre({ navigation }) {
  return (
    <ScrollView style={estilos.container} contentContainerStyle={estilos.conteudo}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={estilos.voltar}>‹ Voltar</Text>
      </TouchableOpacity>

      <Text style={estilos.titulo}>Sobre o app</Text>

      <Text style={estilos.paragrafo}>
        Aplicativo feito em React Native (Expo) conectado ao Firebase. Os usuários
        ficam salvos na coleção "usuarios" do Cloud Firestore e o login é feito
        com o Firebase Authentication.
      </Text>

      <Text style={estilos.subtitulo}>CRUD do app</Text>

      <View style={estilos.item}>
        <Text style={estilos.letra}>C</Text>
        <Text style={estilos.itemTexto}>
          <Text style={estilos.negrito}>Create</Text> — criar a conta na tela Cadastro
        </Text>
      </View>

      <View style={estilos.item}>
        <Text style={estilos.letra}>R</Text>
        <Text style={estilos.itemTexto}>
          <Text style={estilos.negrito}>Read</Text> — ler os dados nas telas Home e Perfil
        </Text>
      </View>

      <View style={estilos.item}>
        <Text style={estilos.letra}>U</Text>
        <Text style={estilos.itemTexto}>
          <Text style={estilos.negrito}>Update</Text> — alterar nome, telefone e cidade na tela Editar
        </Text>
      </View>

      <Text style={estilos.subtitulo}>Tecnologias</Text>
      <Text style={estilos.paragrafo}>
        React Native • Expo • React Navigation • Firebase Authentication • Cloud Firestore
      </Text>
    </ScrollView>
  );
}
