import { useCallback, useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, ActivityIndicator } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';

import { buscarUsuario } from '../../firebase/usuarios';
import { avisar, formatarData } from '../../rsc/funcoes';
import estilos from './estilo';

// R - READ: mostra os dados do usuário salvos no Firestore
export default function Perfil({ navigation }) {
  const [usuario, setUsuario] = useState(null);

  // Busca os dados toda vez que a tela aparece
  // (assim, ao voltar da tela Editar, já mostra os dados novos)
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
        navigation.goBack();
      }
    }
  }

  if (!usuario) {
    return (
      <View style={estilos.carregando}>
        <ActivityIndicator size="large" color="#C2410C" />
      </View>
    );
  }

  return (
    <ScrollView style={estilos.container} contentContainerStyle={estilos.conteudo}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={estilos.voltar}>‹ Voltar</Text>
      </TouchableOpacity>

      <Text style={estilos.titulo}>Meu perfil</Text>

      <View style={estilos.cartao}>
        <View style={estilos.avatar}>
          <Text style={estilos.avatarLetra}>
            {(usuario.nome || '?').charAt(0).toUpperCase()}
          </Text>
        </View>
        <Text style={estilos.nome}>{usuario.nome || 'Sem nome'}</Text>
        <Text style={estilos.email}>{usuario.email}</Text>
      </View>

      <View style={estilos.lista}>
        <Informacao rotulo="Telefone" valor={usuario.telefone} />
        <Informacao rotulo="Cidade" valor={usuario.cidade} />
        <Informacao rotulo="Conta criada em" valor={formatarData(usuario.criadoEm)} />
        <Informacao rotulo="Última atualização" valor={formatarData(usuario.atualizadoEm)} />
      </View>

      <TouchableOpacity style={estilos.botao} onPress={() => navigation.navigate('Editar')}>
        <Text style={estilos.textoBotao}>Editar dados</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

// Uma linha de informação (rótulo + valor)
function Informacao({ rotulo, valor }) {
  return (
    <View style={estilos.linha}>
      <Text style={estilos.rotulo}>{rotulo}</Text>
      <Text style={estilos.valor}>{valor || 'Não informado'}</Text>
    </View>
  );
}
