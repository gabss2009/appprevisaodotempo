import { StyleSheet } from 'react-native';

export default StyleSheet.create({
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

  saudacao: {
    fontSize: 16,
    color: '#475569',
  },

  nome: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 2,
  },

  email: {
    fontSize: 14,
    color: '#C2410C',
    marginTop: 4,
    marginBottom: 25,
  },

  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#FED7AA',
  },

  cardIcone: {
    fontSize: 28,
    marginRight: 15,
  },

  cardTextos: {
    flex: 1,
  },

  cardTitulo: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
  },

  cardDescricao: {
    fontSize: 13,
    color: '#475569',
    marginTop: 3,
  },

  seta: {
    fontSize: 26,
    color: '#C2410C',
  },

  botaoSair: {
    height: 50,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#C2410C',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
  },

  textoSair: {
    color: '#C2410C',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
