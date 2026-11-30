import { StyleSheet } from 'react-native';

// ============================================================
// ESTILO DO APP
// Cores: anil (céu) + amarelo (sol)
// ============================================================

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },

  header: {
    backgroundColor: '#4338CA',
    padding: 25,
    paddingTop: 60,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },

  titulo: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  subtitulo: {
    fontSize: 14,
    color: '#E0E7FF',
    marginTop: 6,
  },

  conteudo: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 5,
  },

  label: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#334155',
    marginTop: 15,
    marginBottom: 7,
  },

  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 15,
    height: 50,
    fontSize: 16,
    color: '#0F172A',
  },

  botao: {
    backgroundColor: '#F59E0B',
    height: 52,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 15,
  },

  botaoDesabilitado: {
    backgroundColor: '#FCD34D',
  },

  textoBotao: {
    color: '#1E1B4B',
    fontSize: 16,
    fontWeight: 'bold',
  },

  mensagem: {
    marginTop: 20,
    fontSize: 14,
    color: '#DC2626',
    textAlign: 'center',
  },

  lista: {
    flex: 1,
    marginTop: 20,
  },

  // ---------- Card do clima de agora ----------
  cardAtual: {
    backgroundColor: '#4F46E5',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
  },

  cidade: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  regiao: {
    fontSize: 13,
    color: '#E0E7FF',
    marginTop: 2,
  },

  iconeAtual: {
    fontSize: 56,
    marginTop: 10,
  },

  temperatura: {
    fontSize: 48,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  descricao: {
    fontSize: 16,
    color: '#E0E7FF',
    marginBottom: 15,
  },

  detalhes: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
    borderTopWidth: 1,
    borderTopColor: '#6366F1',
    paddingTop: 15,
  },

  detalhe: {
    alignItems: 'center',
  },

  detalheValor: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },

  detalheRotulo: {
    fontSize: 12,
    color: '#E0E7FF',
    marginTop: 2,
  },

  // ---------- Lista dos próximos dias ----------
  resultadoTitulo: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 25,
    marginBottom: 12,
  },

  cardDia: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },

  diaNome: {
    flex: 1,
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1E293B',
  },

  diaIcone: {
    width: 40,
    fontSize: 24,
    textAlign: 'center',
  },

  diaChuva: {
    width: 70,
    fontSize: 13,
    color: '#0369A1',
    textAlign: 'center',
  },

  diaTemperatura: {
    width: 80,
    fontSize: 15,
    color: '#334155',
    textAlign: 'right',
  },

  vazio: {
    color: '#475569',
    textAlign: 'center',
    marginTop: 20,
    fontSize: 14,
  },

  creditos: {
    color: '#64748B',
    textAlign: 'center',
    fontSize: 12,
    marginTop: 10,
    marginBottom: 30,
  },
});
