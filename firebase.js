const firebaseConfig = {
  apiKey: "AIzaSyBe0JvN2r6en5sQsT0Inpe2Ef00IovCT1A",
  authDomain: "murad-device-manager.firebaseapp.com",
  databaseURL: "https://murad-device-manager-default-rtdb.firebaseio.com",
  projectId: "murad-device-manager",
  storageBucket: "murad-device-manager.firebasestorage.app",
  messagingSenderId: "648802474021",
  appId: "1:648802474021:web:ded656b6eca192717e07cc"
};

firebase.initializeApp(firebaseConfig);

const auth = firebase.auth();
const database = firebase.database();