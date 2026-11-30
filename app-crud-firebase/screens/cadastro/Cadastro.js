import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, ScrollView } from 'react-native';

import { cadastrarUsuario } from '../../firebase/usuarios';
import { avisar } from '../../rsc/funcoes';
import estilos from './estilo';

// C - CREATE: cria a conta e salva o usuário no Firestore
export default function Cadastro({ navigation }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [confirmarSenha, setConfirmarSenha] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function cadastrar() {
    if (carregando) return;
    setCarregando(true);

    try {
      await cadastrarUsuario(nome, email, senha, confirmarSenha);

      avisar('Pronto!', 'Sua conta foi criada com sucesso.');

      // Depois de criar a conta o usuário já fica logado → vai para a Home
      navigation.reset({ index: 0, routes: [{ name: 'Home' }] });
    } catch (erro) {
      avisar('Atenção', erro.message);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={estilos.container} keyboardShouldPersistTaps="handled">
      <View style={estilos.caixa}>
        <Text style={estilos.titulo}>Criar uma conta</Text>
        <Text style={estilos.subtitulo}>Preencha os dados abaixo</Text>

        <Text style={estilos.texto}>Nome</Text>
        <TextInput
          placeholder="Digite seu nome"
          placeholderTextColor="#94A3B8"
          style={estilos.input}
          value={nome}
          onChangeText={setNome}
          autoCapitalize="words"
        />

        <Text style={estilos.texto}>E-mail</Text>
        <TextInput
          placeholder="fulano@hotmail.com"
          placeholderTextColor="#94A3B8"
          keyboardType="email-address"
          autoCapitalize="none"
          style={estilos.input}
          value={email}
          onChangeText={setEmail}
        />

        <Text style={estilos.texto}>Senha</Text>
        <TextInput
          placeholder="Mínimo de 6 caracteres"
          placeholderTextColor="#94A3B8"
          secureTextEntry={true}
          style={estilos.input}
          value={senha}
          onChangeText={setSenha}
        />

        <Text style={estilos.texto}>Confirmar senha</Text>
        <TextInput
          placeholder="Digite a senha novamente"
          placeholderTextColor="#94A3B8"
          secureTextEntry={true}
          style={estilos.input}
          value={confirmarSenha}
          onChangeText={setConfirmarSenha}
        />

        <TouchableOpacity style={estilos.botao} onPress={cadastrar} disabled={carregando}>
          {carregando ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={estilos.textoBotao}>Cadastrar</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Login')}>
          <Text style={estilos.link}>
            Já possui uma conta? <Text style={estilos.linkDestaque}>Entrar</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
