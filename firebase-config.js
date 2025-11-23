// ===== CONFIGURACAO DO FIREBASE =====
// IMPORTANTE: Substitua os valores abaixo pelas suas credenciais do Firebase
// Voce vai obter essas informacoes seguindo o tutorial em FIREBASE-SETUP.md

 const firebaseConfig = {
    apiKey: "AIzaSyCwHn41c_sn2cdHeNNaWGQ7eM1MjJPZ9ss",
    authDomain: "natal-familia-6d3d1.firebaseapp.com",
    databaseURL: "https://natal-familia-6d3d1-default-rtdb.firebaseio.com",
    projectId: "natal-familia-6d3d1",
    storageBucket: "natal-familia-6d3d1.firebasestorage.app",
    messagingSenderId: "644234511730",
    appId: "1:644234511730:web:5db4923dd689f972a0c9eb"
  };

// Inicializar Firebase
firebase.initializeApp(firebaseConfig);

// Referencia para o Realtime Database
const database = firebase.database();
const selectionsRef = database.ref('selections');

console.log('Firebase inicializado com sucesso!');
