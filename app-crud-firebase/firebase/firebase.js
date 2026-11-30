import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';

// ============================================================
// CONEXÃO COM O FIREBASE
// ⚠️ TROQUE os dados abaixo pelos do SEU projeto Firebase:
// Console do Firebase → ⚙️ Configurações do projeto → Seus apps → app Web
// ============================================================
const firebaseConfig = {
  apiKey: 'COLE_AQUI_A_SUA_API_KEY',
  authDomain: 'SEU-PROJETO.firebaseapp.com',
  projectId: 'SEU-PROJETO',
  storageBucket: 'SEU-PROJETO.firebasestorage.app',
  messagingSenderId: '000000000000',
  appId: 'COLE_AQUI_O_SEU_APP_ID',
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app); // Authentication (login e cadastro)
export const db = getFirestore(app); // Firestore (banco de dados)
