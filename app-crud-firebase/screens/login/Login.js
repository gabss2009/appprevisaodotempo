import { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, ActivityIndicator, ScrollView } from 'react-native';

import { entrar } from '../../firebase/usuarios';
import { avisar } from '../../rsc/funcoes';
import estilos from './estilo';

export default function Login({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [carregando, setCarregando] = useState(false);

  async function fazerLogin() {
    if (carregando) return;
    setCarregando(true);

    try {
      await entrar(email, senha);

      // Login feito → vai para a Home (sem poder voltar para o Login)
      navigation.replace('Home');
    } catch (erro) {
      avisar('Atenção', erro.message);
    } finally {
      setCarregando(false);
    }
  }

  return (
    <ScrollView contentContainerStyle={estilos.container} keyboardShouldPersistTaps="handled">
      <View style={estilos.caixa}>
        <View style={estilos.logo}>
          <Text style={estilos.logoIcone}>🔥</Text>
        </View>

        <Text style={estilos.titulo}>Bem-vindo!</Text>
        <Text style={estilos.subtitulo}>Entre para acessar o seu perfil</Text>

        <Text style={estilos.texto}>E-mail</Text>
        <TextInput
          placeholder="fulano@hotmail.com"
          placeholderTextColor="#94A3B8"
          style={estilos.input}
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
        />

        <Text style={estilos.texto}>Senha</Text>
        <TextInput
          placeholder="Digite sua senha"
          placeholderTextColor="#94A3B8"
          secureTextEntry={true}
          style={estilos.input}
          value={senha}
          onChangeText={setSenha}
          onSubmitEditing={fazerLogin}
        />

        <TouchableOpacity style={estilos.botao} onPress={fazerLogin} disabled={carregando}>
          {carregando ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={estilos.textoBotao}>Entrar</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate('Cadastro')}>
          <Text style={estilos.link}>
            Não possui uma conta? <Text style={estilos.linkDestaque}>Cadastre-se</Text>
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
