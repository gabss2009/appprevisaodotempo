import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { doc, setDoc, getDoc, updateDoc, serverTimestamp } from 'firebase/firestore';

import { auth, db } from './firebase';

// ============================================================
// CRUD DOS USUÁRIOS
// Cada usuário vira um documento na coleção "usuarios" do Firestore.
// O ID do documento é o mesmo ID (uid) do usuário no Authentication.
// ============================================================

// ---------- C - CREATE (Criar / Salvar) ----------
export async function cadastrarUsuario(nome, email, senha, confirmarSenha) {
  if (!nome.trim() || !email.trim() || !senha || !confirmarSenha) {
    throw new Error('Preencha todos os campos.');
  }

  if (senha !== confirmarSenha) {
    throw new Error('As senhas não são iguais.');
  }

  try {
    // Cria o usuário no Firebase Authentication
    const usuarioCriado = await createUserWithEmailAndPassword(auth, email.trim(), senha);
    const uid = usuarioCriado.user.uid;

    // Salva os dados do usuário no Firestore
    await setDoc(doc(db, 'usuarios', uid), {
      nome: nome.trim(),
      email: email.trim(),
      telefone: '',
      cidade: '',
      criadoEm: serverTimestamp(),
      atualizadoEm: serverTimestamp(),
    });
  } catch (erro) {
    throw new Error(traduzirErro(erro));
  }
}

// ---------- R - READ (Ler / Consultar) ----------
export async function buscarUsuario() {
  const usuario = auth.currentUser;

  if (!usuario) {
    throw new Error('Você não está logado. Entre novamente.');
  }

  try {
    const referencia = doc(db, 'usuarios', usuario.uid);
    const documento = await getDoc(referencia);

    if (!documento.exists()) {
      // Perfil ainda não existe (ex.: o cadastro foi feito antes de criar
      // o banco Firestore). Cria um perfil básico para poder editar depois.
      const perfilBasico = { nome: '', email: usuario.email, telefone: '', cidade: '' };
      await setDoc(referencia, perfilBasico);
      return perfilBasico;
    }

    return documento.data();
  } catch (erro) {
    throw new Error(traduzirErro(erro));
  }
}

// ---------- U - UPDATE (Atualizar / Alterar) ----------
export async function atualizarUsuario(nome, telefone, cidade) {
  const usuario = auth.currentUser;

  if (!usuario) {
    throw new Error('Você não está logado. Entre novamente.');
  }

  if (!nome.trim()) {
    throw new Error('O nome não pode ficar vazio.');
  }

  try {
    await updateDoc(doc(db, 'usuarios', usuario.uid), {
      nome: nome.trim(),
      telefone: telefone.trim(),
      cidade: cidade.trim(),
      atualizadoEm: serverTimestamp(),
    });
  } catch (erro) {
    throw new Error(traduzirErro(erro));
  }
}

// ---------- Login e logout (Authentication) ----------
export async function entrar(email, senha) {
  if (!email.trim() || !senha) {
    throw new Error('Digite o e-mail e a senha.');
  }

  try {
    await signInWithEmailAndPassword(auth, email.trim(), senha);
  } catch (erro) {
    throw new Error(traduzirErro(erro));
  }
}

export async function sair() {
  await signOut(auth);
}

// Troca os códigos de erro do Firebase por mensagens em português
function traduzirErro(erro) {
  const mensagens = {
    'auth/email-already-in-use': 'Este e-mail já está cadastrado.',
    'auth/invalid-email': 'Digite um e-mail válido.',
    'auth/weak-password': 'A senha precisa ter pelo menos 6 caracteres.',
    'auth/invalid-credential': 'E-mail ou senha incorretos.',
    'auth/user-not-found': 'E-mail ou senha incorretos.',
    'auth/wrong-password': 'E-mail ou senha incorretos.',
    'auth/too-many-requests': 'Muitas tentativas. Espere um pouco e tente de novo.',
    'auth/network-request-failed': 'Sem conexão. Verifique sua internet.',
    'auth/operation-not-allowed': 'Ative o login por E-mail/senha no Authentication do Firebase.',
    'auth/configuration-not-found': 'Ative o Authentication (E-mail/senha) no console do Firebase.',
    'permission-denied': 'Sem permissão no banco. Confira as regras do Firestore.',
    'unavailable': 'Sem conexão com o banco de dados. Verifique sua internet.',
    'not-found': 'Banco de dados não encontrado. Crie o Firestore no console do Firebase.',
  };

  if (erro.code && erro.code.includes('api-key')) {
    return 'Firebase não configurado: cole os dados do seu projeto em firebase/firebase.js.';
  }

  return mensagens[erro.code] || `Não foi possível concluir (${erro.code || 'erro desconhecido'}).`;
}
