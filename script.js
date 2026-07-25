// ⚠️ BAS ISKE ANDAR KI CHIZEIN BADALNI HAIN:
      const firebaseConfig = {
        apiKey: "AIzaSyCxQwy9tpijTtzglC9sad53gdppSDAut4E",
        authDomain: "makemyfit-c0dbb.firebaseapp.com",
        projectId: "makemyfit-c0dbb",
        storageBucket: "makemyfit-c0dbb.firebasestorage.app",
        messagingSenderId: "68506354768",
        appId: "1:68506354768:web:2c22fbf2037d1cb537fd55"
      };
      // -------------------------------
      // 2. GOOGLE OAUTH LOGIN (POPUP METHOD - NO DOMAIN ERROR)
      // -------------------------------
      if (googleLoginBtn) {
          googleLoginBtn.addEventListener("click", () => {
              const provider = new firebase.auth.GoogleAuthProvider();
              
              // Isse double click wala error nahi aayega
              googleLoginBtn.disabled = true;
              googleLoginBtn.innerHTML = "Opening Google...";

              // Seedha popup khulega, isme localhost ya .com ki koi setting nahi karni padti!
              auth.signInWithPopup(provider)
                  .then((result) => {
                      alert("✅ Google Login Successful!");
                      window.location.href = "profile.html";
                  })
                  .catch((error) => {
                      alert("❌ Error: " + error.message);
                      googleLoginBtn.disabled = false;
                      googleLoginBtn.innerHTML = "Continue with Google";
                  });
          });
      }