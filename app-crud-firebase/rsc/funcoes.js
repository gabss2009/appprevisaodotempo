import { Alert, Platform } from 'react-native';

// Mostra um aviso na tela.
// No navegador o Alert do React Native não aparece,
// então lá usamos o alert do próprio navegador.
export function avisar(titulo, mensagem) {
  if (Platform.OS === 'web') {
    window.alert(`${titulo}\n\n${mensagem}`);
  } else {
    Alert.alert(titulo, mensagem);
  }
}

// Converte a data do Firestore (Timestamp) em texto: "30/11/2026 às 08:20"
export function formatarData(timestamp) {
  if (!timestamp) return '—';

  const data = timestamp.toDate();
  const doisDigitos = (numero) => String(numero).padStart(2, '0');

  return (
    `${doisDigitos(data.getDate())}/${doisDigitos(data.getMonth() + 1)}/${data.getFullYear()}` +
    ` às ${doisDigitos(data.getHours())}:${doisDigitos(data.getMinutes())}`
  );
}
