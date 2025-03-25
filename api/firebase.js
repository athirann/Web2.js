const firebaseConfig = {
    apiKey: "AIzaSyCkyMvvnX0utTBP_Imx8V9LD0SRkzvKSlk",
    authDomain: "apeule-musick.firebaseapp.com",
    projectId: "apeule-musick",
    storageBucket: "apeule-musick.firebasestorage.app",
    messagingSenderId: "587829473593",
    appId: "1:587829473593:web:c481e9b70a3f05d763f8e8",
    measurementId: "G-F58PXRKQRM"
  };
  
  firebase.initializeApp(firebaseConfig);
  const auth = firebase.auth();
  
  async function signUp(email, password) {
    try {
      await firebase.auth().createUserWithEmailAndPassword(email, password);
      alert("Compte créé !");
    } catch (error) {
      alert("Erreur: " + error.message);
    }
  }

  async function logIn(email, password) {
      await firebase.auth().signInWithEmailAndPassword(email, password);
    
  }
  
  window.logIn = logIn;
  
  
  window.observeAuthState = function(callback) {
    auth.onAuthStateChanged(callback);
  };

  const db = firebase.firestore();

  window.addFavorite = async function(releaseId, releaseData) {
    const user = firebase.auth().currentUser;
    if (!user) {
      alert("Connecte-toi !");
      return;
    }
  
    try {
      // Crée un doc spécifique pour cet utilisateur
      await db.collection("users")
      .doc(user.uid)
      .collection("favorites")
      .doc(releaseId)
      .set({
        id: releaseId,
        title: releaseData.title,
        cover_image: releaseData.cover_image, // par exemple
        addedAt: firebase.firestore.FieldValue.serverTimestamp()
      });
      alert("Favori ajouté !");
    } catch (error) {
      alert("Erreur : " + error.message);
    }
  };


  window.signUp = signUp;
  window.logIn = logIn;
  
