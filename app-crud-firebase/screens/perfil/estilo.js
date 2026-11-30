import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  carregando: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF7ED',
  },

  container: {
    flex: 1,
    backgroundColor: '#FFF7ED',
  },

  conteudo: {
    width: '100%',
    maxWidth: 480,
    alignSelf: 'center',
    padding: 25,
    paddingTop: 60,
  },

  voltar: {
    fontSize: 16,
    color: '#C2410C',
    fontWeight: 'bold',
  },

  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 10,
    marginBottom: 20,
  },

  cartao: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#FED7AA',
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#C2410C',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },

  avatarLetra: {
    fontSize: 34,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  nome: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
  },

  email: {
    fontSize: 14,
    color: '#475569',
    marginTop: 3,
  },

  lista: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 18,
    marginTop: 15,
    borderWidth: 1,
    borderColor: '#FED7AA',
  },

  linha: {
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: '#FFEDD5',
  },

  rotulo: {
    fontSize: 12,
    color: '#475569',
  },

  valor: {
    fontSize: 16,
    color: '#1E293B',
    marginTop: 3,
  },

  botao: {
    backgroundColor: '#C2410C',
    height: 52,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 25,
  },

  textoBotao: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
