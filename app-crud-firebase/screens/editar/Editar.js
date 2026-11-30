import { useEffect, useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, ScrollView } from 'react-native';

import { buscarUsuario, atualizarUsuario } from '../../firebase/usuarios';
import { avisar } from '../../rsc/funcoes';
import estilos from './estilo';

// U - UPDATE: altera os dados do usuário no Firestore
export default function Editar({ navigation }) {
  const [email, setEmail] = useState('');
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [cidade, setCidade] = useState('');
  const [carregando, setCarregando] = useState(true);
  const [salvando, setSalvando] = useState(false);

  // Preenche o formulário com os dados atuais
  useEffect(() => {
    async function carregarDados() {
      try {
        const dados = await buscarUsuario();
        setEmail(dados.email || '');
        setNome(dados.nome || '');
        setTelefone(dados.telefone || '');
        setCidade(dados.cidade || '');
      } catch (erro) {
        avisar('Erro', erro.message);
        navigation.goBack();
      } finally {
        setCarregando(false);
      }
    }

    carregarDados();
  }, []);

  async function salvar() {
    if (salvando) return;
    setSalvando(true);

    try {
      await atualizarUsuario(nome, telefone, cidade);
      avisar('Pronto!', 'Seus dados foram atualizados.');
      navigation.goBack();
    } catch (erro) {
      avisar('Atenção', erro.message);
    } finally {
      setSalvando(false);
    }
  }

  if (carregando) {
    return (
      <View style={estilos.carregando}>
        <ActivityIndicator size="large" color="#C2410C" />
      </View>
    );
  }

  return (
    <ScrollView
      style={estilos.container}
      contentContainerStyle={estilos.conteudo}
      keyboardShouldPersistTaps="handled"
    >
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={estilos.voltar}>‹ Voltar</Text>
      </TouchableOpacity>

      <Text style={estilos.titulo}>Editar dados</Text>
      <Text style={estilos.subtitulo}>Altere suas informações e toque em salvar.</Text>

      <Text style={estilos.texto}>E-mail (não pode ser alterado)</Text>
      <Text style={estilos.campoBloqueado}>{email}</Text>

      <Text style={estilos.texto}>Nome</Text>
      <TextInput
        placeholder="Digite seu nome"
        placeholderTextColor="#94A3B8"
        style={estilos.input}
        value={nome}
        onChangeText={setNome}
        autoCapitalize="words"
      />

      <Text style={estilos.texto}>Telefone</Text>
      <TextInput
        placeholder="(11) 91234-5678"
        placeholderTextColor="#94A3B8"
        style={estilos.input}
        value={telefone}
        onChangeText={setTelefone}
        keyboardType="phone-pad"
      />

      <Text style={estilos.texto}>Cidade</Text>
      <TextInput
        placeholder="Ex: São Paulo"
        placeholderTextColor="#94A3B8"
        style={estilos.input}
        value={cidade}
        onChangeText={setCidade}
        autoCapitalize="words"
      />

      <TouchableOpacity style={estilos.botao} onPress={salvar} disabled={salvando}>
        {salvando ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={estilos.textoBotao}>Salvar alterações</Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}
