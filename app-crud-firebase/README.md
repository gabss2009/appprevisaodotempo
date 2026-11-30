# 🔥 CRUD com Firebase

Aplicativo em **React Native (Expo)** conectado ao **Firebase** (Authentication + Cloud Firestore), com navegação entre telas e CRUD até o **U**:

| Letra | Operação | Onde acontece | Função do Firebase |
|---|---|---|---|
| **C** | Create (criar / salvar) | Tela **Cadastro** | `createUserWithEmailAndPassword` + `setDoc` |
| **R** | Read (ler / consultar) | Telas **Home** e **Perfil** | `getDoc` |
| **U** | Update (atualizar / alterar) | Tela **Editar** | `updateDoc` |

## Telas

- **Login**: entrar com e-mail e senha
- **Cadastro**: criar a conta (C)
- **Home**: menu principal, mostra o nome do usuário (R)
- **Perfil**: mostra todos os dados salvos (R)
- **Editar**: altera nome, telefone e cidade (U)
- **Sobre**: explica o app

## Estrutura do projeto

```
├── App.js               → navegação entre as telas (Stack Navigator)
├── firebase/
│   ├── firebase.js      → conexão com o Firebase (Auth + Firestore)
│   └── usuarios.js      → funções do CRUD (criar, ler e atualizar) + login/logout
├── rsc/
│   └── funcoes.js       → funções de apoio (avisos e formatação de data)
└── screens/
    ├── login/           → Login.js + estilo.js
    ├── cadastro/        → Cadastro.js + estilo.js
    ├── home/            → Home.js + estilo.js
    ├── perfil/          → Perfil.js + estilo.js
    ├── editar/          → Editar.js + estilo.js
    └── sobre/           → Sobre.js + estilo.js
```

## Como os dados ficam no Firestore

Coleção `usuarios`, com um documento por usuário (o ID do documento é o `uid` do Authentication):

```json
{
  "nome": "Maria Oliveira",
  "email": "maria@email.com",
  "telefone": "(19) 98765-4321",
  "cidade": "Campinas",
  "criadoEm": "data de criação",
  "atualizadoEm": "data da última alteração"
}
```

## Configurar o Firebase (obrigatório para rodar)

1. Acesse o [console do Firebase](https://console.firebase.google.com) e crie um projeto.
2. Na página do projeto, clique no ícone **Web (`</>`)**, dê um nome ao app e copie o objeto `firebaseConfig`.
3. Cole esses dados no arquivo `firebase/firebase.js`, no lugar dos textos de exemplo.
4. Em **Authentication → Método de login**, ative **E-mail/senha**.
5. Em **Firestore Database**, clique em **Criar banco de dados**. Depois, na aba **Regras**, cole o código abaixo e clique em **Publicar**:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /usuarios/{uid} {
      allow read, write: if request.auth != null && request.auth.uid == uid;
    }
  }
}
```

Essas regras deixam cada usuário ler e alterar **somente os próprios dados**.

> Os dados do `firebaseConfig` não são uma senha: eles só identificam o projeto e podem ficar no GitHub. Quem protege os dados são as regras do Firestore.

## Como executar

```bash
npm install
npx expo start      # depois escaneie o QR Code com o app Expo Go
```

Para abrir no navegador:

```bash
npm run web
```

## Tecnologias

- React Native + Expo
- React Navigation (native-stack)
- Firebase Authentication
- Cloud Firestore
