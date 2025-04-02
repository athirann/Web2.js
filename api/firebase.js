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
  const db = firebase.firestore();

  async function signUp(email, password,pseudo) {
      await firebase.auth().createUserWithEmailAndPassword(email, password);
      const user = firebase.auth().currentUser;
      await db.collection("users").doc(user.uid).set({
        email: email,
        pseudo: pseudo,
        addedAt: firebase.firestore.FieldValue.serverTimestamp()
      });
     
  }

  async function logIn(email, password) {
      await firebase.auth().signInWithEmailAndPassword(email, password);
    
  }

  
  
  
  
  window.observeAuthState = function(callback) {
    auth.onAuthStateChanged(callback);
  };

  window.getUserData = async function () {
    const user = firebase.auth().currentUser;
    const doc = await db.collection("users").doc(user.uid).get();
    const data = doc.data();
    console.log("Pseudo :", data.pseudo);
    return data;
    };    


  window.addFavorite = async function(releaseId, releaseData) {
    const user = firebase.auth().currentUser;
    if (!user) {
      alert("Connecte-toi !");
      return;
    }
  
    try {
      await db.collection("users")
      .doc(user.uid)
      .collection("favorites")
      .doc(releaseId)
      .set({
        id: releaseId,
        title: releaseData.title,
        cover_image: releaseData.cover_image, 
        addedAt: firebase.firestore.FieldValue.serverTimestamp()
      });
      alert("Favori ajouté !");
    } catch (error) {
      alert("Erreur : " + error.message);
    }
  };


  window.signUp = signUp;
  window.logIn = logIn;
  
