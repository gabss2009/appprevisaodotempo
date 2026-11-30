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
  },

  subtitulo: {
    fontSize: 14,
    color: '#475569',
    marginTop: 5,
    marginBottom: 10,
  },

  texto: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#334155',
    marginTop: 12,
    marginBottom: 6,
  },

  campoBloqueado: {
    backgroundColor: '#FFEDD5',
    borderRadius: 12,
    paddingHorizontal: 15,
    paddingVertical: 14,
    fontSize: 16,
    color: '#475569',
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
});
