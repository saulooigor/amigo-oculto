# Guia de Configuracao do Firebase

Este guia vai te ensinar passo a passo como configurar o Firebase para o projeto Amigo Oculto de Natal.

## Por que Firebase?

O Firebase Realtime Database permite:
- **Sincronizacao em tempo real** entre todos os dispositivos
- **Prevencao de conflitos** - se duas pessoas tentarem escolher o mesmo presente simultaneamente, apenas uma consegue
- **Persistencia na nuvem** - os dados nao ficam apenas no navegador
- **100% gratuito** para projetos pequenos como este

---

## Passo 1: Criar Conta no Firebase

1. Acesse: [https://console.firebase.google.com/](https://console.firebase.google.com/)
2. Faca login com sua conta Google (ou crie uma se nao tiver)
3. Clique em **"Adicionar projeto"** ou **"Create a project"**

---

## Passo 2: Criar Projeto

1. **Nome do projeto**: Digite algo como `amigo-oculto-natal` ou `presentes-familia`
2. Clique em **"Continuar"**
3. **Google Analytics**: Pode desativar (nao e necessario para este projeto)
4. Clique em **"Criar projeto"**
5. Aguarde alguns segundos ate o projeto ser criado
6. Clique em **"Continuar"**

---

## Passo 3: Configurar o Realtime Database

1. No menu lateral esquerdo, procure por **"Realtime Database"** (tem um icone de cilindro/database)
2. Clique em **"Criar banco de dados"** ou **"Create database"**
3. **Localizacao**: Escolha `United States (us-central1)` ou a mais proxima de voce
4. Clique em **"Proximo"**
5. **Regras de seguranca**: Selecione **"Iniciar no modo de teste"** ou **"Start in test mode"**
   - Isso permite leitura/escrita sem autenticacao (perfeito para projetos simples)
6. Clique em **"Ativar"**

**IMPORTANTE**: O banco sera criado vazio, esta tudo certo!

---

## Passo 4: Obter as Credenciais

Agora vamos pegar as informacoes que voce precisa adicionar no codigo.

### 4.1. Adicionar o App Web

1. Na pagina inicial do projeto (Overview), clique no icone **</>** (Web)
2. **Nome do app**: Digite algo como `Amigo Oculto Web`
3. **NAO** marque a opcao "Firebase Hosting"
4. Clique em **"Registrar app"**

### 4.2. Copiar as Configuracoes

Voce vai ver um codigo JavaScript parecido com isto:

```javascript
const firebaseConfig = {
  apiKey: "AIzaSyBxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
  authDomain: "amigo-oculto-natal.firebaseapp.com",
  databaseURL: "https://amigo-oculto-natal-default-rtdb.firebaseio.com",
  projectId: "amigo-oculto-natal",
  storageBucket: "amigo-oculto-natal.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890"
};
```

**COPIE TODOS ESSES VALORES!** Voce vai precisar deles no proximo passo.

---

## Passo 5: Configurar o Arquivo firebase-config.js

1. Abra o arquivo `firebase-config.js` no seu editor
2. Substitua os valores com os que voce copiou:

```javascript
const firebaseConfig = {
    apiKey: "COLE_SUA_API_KEY_AQUI",
    authDomain: "COLE_SEU_AUTH_DOMAIN_AQUI",
    databaseURL: "COLE_SUA_DATABASE_URL_AQUI",
    projectId: "COLE_SEU_PROJECT_ID_AQUI",
    storageBucket: "COLE_SEU_STORAGE_BUCKET_AQUI",
    messagingSenderId: "COLE_SEU_MESSAGING_ID_AQUI",
    appId: "COLE_SEU_APP_ID_AQUI"
};
```

### Exemplo Real (NAO COPIE ESTE, USE O SEU!):

```javascript
const firebaseConfig = {
    apiKey: "AIzaSyBxxxxxxxxxxxxxxxxxxxxxxxxxxxxx",
    authDomain: "amigo-oculto-natal.firebaseapp.com",
    databaseURL: "https://amigo-oculto-natal-default-rtdb.firebaseio.com",
    projectId: "amigo-oculto-natal",
    storageBucket: "amigo-oculto-natal.appspot.com",
    messagingSenderId: "123456789012",
    appId: "1:123456789012:web:abcdef1234567890"
};
```

3. Salve o arquivo

---

## Passo 6: Configurar Regras de Seguranca (Opcional mas Recomendado)

Para maior seguranca, vamos configurar regras que permitem que qualquer pessoa leia e escreva, mas NAO apague todo o banco:

1. No console do Firebase, va em **"Realtime Database"**
2. Clique na aba **"Regras"** ou **"Rules"**
3. Substitua o conteudo por:

```json
{
  "rules": {
    "selections": {
      ".read": true,
      ".write": true,
      "$person": {
        "$giftId": {
          ".validate": "newData.hasChildren(['selectedBy', 'timestamp'])"
        }
      }
    }
  }
}
```

4. Clique em **"Publicar"** ou **"Publish"**

### O que essas regras fazem?
- Permite leitura e escrita em `selections`
- Valida que os dados tem a estrutura correta
- Impede exclusao acidental do banco todo

**ATENCAO**: Essas regras permitem acesso publico. Para uso familiar esta OK, mas nao use em producao com dados sensiveis!

---

## Passo 7: Testar o Sistema

1. Abra o arquivo `index.html` no navegador
2. Adicione `?user=a7f3e9c2` no final da URL (exemplo: `file:///C:/Users/seu-usuario/amigo-oculto/index.html?user=a7f3e9c2`)
3. Abra o console do navegador (F12)
4. Voce deve ver:
   ```
   Firebase inicializado com sucesso!
   Amigo Oculto de Natal - Sistema Carregado!
   ```

### Teste de Sincronizacao:

1. Abra o site em **duas abas diferentes** ou **dois navegadores**
2. Em uma aba, acesse como Saulo: `?user=a7f3e9c2`
3. Em outra aba, acesse como Sabrina: `?user=b2d8f4a1`
4. Escolha um presente como Saulo
5. **INSTANTANEAMENTE** esse presente deve aparecer como "bloqueado" para Sabrina!

---

## Passo 8: Monitorar os Dados (Opcional)

Para ver os dados sendo salvos em tempo real:

1. No console do Firebase, va em **"Realtime Database"**
2. Clique na aba **"Dados"** ou **"Data"**
3. Voce vera a estrutura:
   ```
   selections/
     Saulo/
       s1/
         selectedBy: "b2d8f4a1"
         timestamp: 1701234567890
   ```

Isso mostra que o usuario `b2d8f4a1` (Sabrina) escolheu o presente `s1` para Saulo!

---

## Solucao de Problemas

### Erro: "Firebase nao configurado"
- Verifique se voce editou o arquivo `firebase-config.js` com suas credenciais
- Verifique se nao tem erros de digitacao nas credenciais

### Erro: "Permission denied"
- Va em Regras do Realtime Database
- Certifique-se que `.read` e `.write` estao como `true` em `selections`

### Presentes nao sincronizam entre dispositivos
- Verifique sua conexao com a internet
- Abra o console (F12) e veja se tem erros
- Verifique se a `databaseURL` esta correta no `firebase-config.js`

### Duas pessoas conseguem escolher o mesmo presente
- Isso NAO deve acontecer! O sistema usa transacoes Firebase
- Se acontecer, pode ser problema de conexao lenta
- O Firebase vai resolver automaticamente e uma das escolhas sera desfeita

---

## Estrutura dos Dados no Firebase

O banco de dados tera esta estrutura:

```
selections/
  Saulo/
    s1/
      selectedBy: "b2d8f4a1"  (hash do usuario que escolheu)
      timestamp: 1701234567890
    s3/
      selectedBy: "c9e1a5f7"
      timestamp: 1701234568000
  Sabrina/
    sb2/
      selectedBy: "a7f3e9c2"
      timestamp: 1701234569000
```

---

## Links dos Usuarios

Compartilhe estes links com sua familia:

- **Saulo**: `[SEU_DOMINIO]/index.html?user=a7f3e9c2`
- **Sabrina**: `[SEU_DOMINIO]/index.html?user=b2d8f4a1`
- **Rose**: `[SEU_DOMINIO]/index.html?user=c9e1a5f7`
- **Izabela**: `[SEU_DOMINIO]/index.html?user=d4b7c2e8`

Se estiver testando localmente, substitua `[SEU_DOMINIO]` pelo caminho completo do arquivo.

---

## Hospedagem Gratuita (Opcional)

Para facilitar o compartilhamento, voce pode hospedar gratuitamente em:

### Opcao 1: Firebase Hosting (Recomendado)
1. No terminal, instale o Firebase CLI: `npm install -g firebase-tools`
2. Faca login: `firebase login`
3. Inicialize: `firebase init hosting`
4. Deploy: `firebase deploy --only hosting`
5. Seu site estara em: `https://SEU-PROJECT-ID.web.app`

### Opcao 2: GitHub Pages
1. Crie um repositorio no GitHub
2. Faca upload dos arquivos
3. Ative GitHub Pages nas configuracoes
4. Acesse: `https://seu-usuario.github.io/nome-do-repo/`

### Opcao 3: Netlify Drop
1. Acesse [https://app.netlify.com/drop](https://app.netlify.com/drop)
2. Arraste a pasta do projeto
3. Pronto! Voce tera um link publico

---

## Seguranca e Privacidade

- Os hashes das URLs (a7f3e9c2, etc) nao sao "secretos", mas sao dificeis de adivinhar
- Ninguem consegue ver quem escolheu presente para quem (so ve "ja foi escolhido")
- Os dados ficam armazenados no Firebase ate voce apagar manualmente
- Para apagar todos os dados: va em Realtime Database > Dados > selections > Delete

---

## Pronto!

Agora seu sistema de Amigo Oculto esta 100% funcional com:

✅ Sincronizacao em tempo real
✅ Prevencao de conflitos
✅ Funciona em qualquer dispositivo
✅ Totalmente gratuito

**Feliz Natal!** 🎄🎁

---

## Suporte

Se tiver problemas:
1. Abra o console do navegador (F12) e veja se tem erros
2. Verifique se seguiu todos os passos corretamente
3. Certifique-se que o Firebase esta configurado corretamente

Duvidas? Verifique a documentacao oficial: [https://firebase.google.com/docs/database](https://firebase.google.com/docs/database)
