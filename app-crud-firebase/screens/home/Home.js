import { useCallback, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import { buscarUsuario, sair } from '../../firebase/usuarios';
import { avisar } from '../../rsc/funcoes';
import estilos from './estilo';

export default function Home({ navigation }) {
  const [usuario, setUsuario] = useState(null);

  // Lê os dados do usuário toda vez que a tela aparece
  useFocusEffect(
    useCallback(() => {
      carregarDados();
    }, [])
  );

  async function carregarDados() {
    try {
      const dados = await buscarUsuario();
      setUsuario(dados);
    } catch (erro) {
      // Só mostra o erro se a tela ainda estiver aberta
      if (navigation.isFocused()) {
        avisar('Erro', erro.message);
      }
    }
  }

  async function fazerLogout() {
    try {
      await sair();
      navigation.reset({ index: 0, routes: [{ name: 'Login' }] });
    } catch (erro) {
      avisar('Erro', 'Não foi possível sair. Tente novamente.');
    }
  }

  return (
    <ScrollView style={estilos.container} contentContainerStyle={estilos.conteudo}>
      <Text style={estilos.saudacao}>Olá, 👋</Text>
      <Text style={estilos.nome}>{usuario ? usuario.nome || 'Usuário' : '...'}</Text>
      <Text style={estilos.email}>{usuario ? usuario.email : ''}</Text>

      <TouchableOpacity style={estilos.card} onPress={() => navigation.navigate('Perfil')}>
        <Text style={estilos.cardIcone}>👤</Text>
        <View style={estilos.cardTextos}>
          <Text style={estilos.cardTitulo}>Meu perfil</Text>
          <Text style={estilos.cardDescricao}>Ver os meus dados salvos</Text>
        </View>
        <Text style={estilos.seta}>›</Text>
      </TouchableOpacity>

      <TouchableOpacity style={estilos.card} onPress={() => navigation.navigate('Editar')}>
        <Text style={estilos.cardIcone}>✏️</Text>
        <View style={estilos.cardTextos}>
          <Text style={estilos.cardTitulo}>Editar dados</Text>
          <Text style={estilos.cardDescricao}>Alterar nome, telefone e cidade</Text>
        </View>
        <Text style={estilos.seta}>›</Text>
      </TouchableOpacity>

      <TouchableOpacity style={estilos.card} onPress={() => navigation.navigate('Sobre')}>
        <Text style={estilos.cardIcone}>ℹ️</Text>
        <View style={estilos.cardTextos}>
          <Text style={estilos.cardTitulo}>Sobre o app</Text>
          <Text style={estilos.cardDescricao}>Como o CRUD funciona</Text>
        </View>
        <Text style={estilos.seta}>›</Text>
      </TouchableOpacity>

      <TouchableOpacity style={estilos.botaoSair} onPress={fazerLogout}>
        <Text style={estilos.textoSair}>Sair</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}
