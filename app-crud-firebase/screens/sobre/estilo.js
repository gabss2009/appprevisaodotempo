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
    marginBottom: 15,
  },

  subtitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 20,
    marginBottom: 10,
  },

  paragrafo: {
    fontSize: 15,
    lineHeight: 22,
    color: '#334155',
  },

  item: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#FED7AA',
  },

  letra: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#C2410C',
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 36,
    marginRight: 12,
    overflow: 'hidden',
  },

  itemTexto: {
    flex: 1,
    fontSize: 14,
    color: '#334155',
  },

  negrito: {
    fontWeight: 'bold',
    color: '#1E293B',
  },
});
