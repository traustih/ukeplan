// ============================================================
// FIREBASE-OPPSETT
// Erstatt "null" under med firebaseConfig-objektet fra Firebase-konsollen
// (alt fra { til } ). Husk at databaseURL må være med.
// ============================================================
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSyB_bt9AFgOvp34wTnMzt7kYNT_FCn7q0Ow",
  authDomain: "vikuplan-bd4d4.firebaseapp.com",
  databaseURL: "https://vikuplan-bd4d4-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "vikuplan-bd4d4",
  storageBucket: "vikuplan-bd4d4.firebasestorage.app",
  messagingSenderId: "629391425598",
  appId: "1:629391425598:web:bc19513d541c9dd230d16f"
};

/* Slik skal det se ut når det er fylt inn (eksempel):
window.FIREBASE_CONFIG = {
  apiKey: "AIzaSy...",
  authDomain: "vikan-okkar.firebaseapp.com",
  databaseURL: "https://vikan-okkar-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "vikan-okkar",
  storageBucket: "vikan-okkar.firebasestorage.app",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123"
};
*/
