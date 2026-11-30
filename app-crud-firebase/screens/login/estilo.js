import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    backgroundColor: '#FFF7ED',
    padding: 25,
    paddingTop: 60,
  },

  caixa: {
    width: '100%',
    maxWidth: 420,
    alignSelf: 'center',
  },

  logo: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#FFEDD5',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 15,
  },

  logoIcone: {
    fontSize: 44,
  },

  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1E293B',
    textAlign: 'center',
  },

  subtitulo: {
    fontSize: 14,
    color: '#475569',
    textAlign: 'center',
    marginTop: 5,
    marginBottom: 15,
  },

  texto: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#334155',
    marginTop: 12,
    marginBottom: 6,
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#FED7AA',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 50,
    fontSize: 16,
    color: '#0F172A',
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

  link: {
    textAlign: 'center',
    color: '#475569',
    fontSize: 14,
    marginTop: 20,
  },

  linkDestaque: {
    color: '#C2410C',
    fontWeight: 'bold',
  },
});
