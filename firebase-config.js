

const firebaseConfig = {
  apiKey: "AIzaSyBAkqRZnZGjymdImgXLBYFa9APhN6ohL2k",
  authDomain: "speed-garage-pro.firebaseapp.com",
  projectId: "speed-garage-pro",
  storageBucket: "speed-garage-pro.firebasestorage.app",
  messagingSenderId: "548141487779",
  appId: "1:548141487779:web:abf989fec2416edc41d116"
};

// Vérifier que Firebase est chargé
if (typeof firebase === "undefined") {
  throw new Error("Les bibliothèques Firebase ne sont pas chargées.");
}

// Initialiser Firebase une seule fois
if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

// Initialiser Firestore et Authentication
window.garageDb = firebase.firestore();
window.garageAuth = firebase.auth();

console.log("Firebase SPEED GARAGE PRO initialisé", {
  projectId: firebase.app().options.projectId,
  firestore: !!window.garageDb,
  auth: !!window.garageAuth
});

