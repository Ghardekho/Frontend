// ========================================
// MakeMyFit Auth.js
// Complete Fixed Code
// ========================================
alert("BRO CODE LOAD HO GAYA HAI!");
// baaki ka saara code iske neeche rahega...
console.log("AUTH FILE LOADED");

// Supabase Client Check
const supabase = window.supabaseClient;
if (!supabase) {
    console.error("❌ Error: window.supabaseClient undefined hai! Pehle Supabase CDN aur config load karo.");
}

// -------------------------------
// DOM Elements (Safely Fetched)
// -------------------------------
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");

const signupEmail = document.getElementById("signupEmail");
const signupPassword = document.getElementById("signupPassword");
const confirmPassword = document.getElementById("confirmPassword");
const signupBtn = document.getElementById("signupBtn");

const googleLoginBtn = document.getElementById("googleLogin");
const googleSignupBtn = document.getElementById("googleSignup");
const forgotPasswordBtn = document.getElementById("forgotPassword");

// -------------------------------
// Utility Functions
// -------------------------------
function showError(message) {
    alert("❌ " + message);
}

function showSuccess(message) {
    alert("✅ " + message);
}

function setLoading(button, loading) {
    if (!button) return;
    if (loading) {
        button.disabled = true;
        button.dataset.text = button.innerHTML;
        button.innerHTML = "Please Wait...";
    } else {
        button.disabled = false;
        button.innerHTML = button.dataset.text || "Submit";
    }
}

// -------------------------------
// Session Check & Dashboard Protection
// -------------------------------
async function checkSession() {
    if (!supabase) return;
    try {
        const { data, error } = await supabase.auth.getSession();
        if (error) throw error;

        const isLoginPage = window.location.pathname.includes("index.html") || window.location.pathname === "/";
        const isDashboard = window.location.pathname.includes("dashboard.html");

        // Agar user logged in hai aur login page par hai -> Dashboard bhejo
        if (data.session && isLoginPage) {
            window.location.href = "dashboard.html";
        }
        
        // Dashboard Protection: Agar logged in nahi hai aur dashboard par hai -> Login page bhejo
        if (!data.session && isDashboard) {
            window.location.href = "index.html";
        }

        if (data.session) {
            console.log("Logged In User :", data.session.user.email);
        }
    } catch (err) {
        console.error("Session check error:", err);
    }
}

// Run session check immediately
checkSession();

// -------------------------------
// Login Logic
// -------------------------------
async function loginUser() {
    if (!emailInput || !passwordInput) return;
    
    const email = emailInput.value.trim();
    const password = passwordInput.value;

    if (!email || !password) {
        showError("Please enter Email and Password.");
        return;
    }

    try {
        setLoading(loginBtn, true);
        const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password
        });

        if (error) throw error;

        showSuccess("Login Successful!");
        setTimeout(() => {
            window.location.href = "dashboard.html";
        }, 800);

    } catch (err) {
        showError(err.message);
    } finally {
        setLoading(loginBtn, false);
    }
}

if (loginBtn) {
    loginBtn.addEventListener("click", loginUser);
}

// Enter Key for Login (Safe Check)
if (emailInput && passwordInput) {
    [emailInput, passwordInput].forEach(input => {
        input.addEventListener("keydown", function (e) {
            if (e.key === "Enter") {
                loginUser();
            }
        });
    });
}

// -------------------------------
// Signup Logic
// -------------------------------
async function signupUser() {
    if (!signupEmail || !signupPassword || !confirmPassword) return;

    const email = signupEmail.value.trim();
    const password = signupPassword.value;
    const confirm = confirmPassword.value;

    if (!email || !password || !confirm) {
        showError("Please fill all fields.");
        return;
    }

    if (password.length < 6) {
        showError("Password must be at least 6 characters.");
        return;
    }

    if (password !== confirm) {
        showError("Passwords do not match.");
        return;
    }

    try {
        setLoading(signupBtn, true);
        const { data, error } = await supabase.auth.signUp({
            email: email,
            password: password
        });

        if (error) throw error;

        showSuccess("Account Created Successfully!");
        setTimeout(() => {
            window.location.href = "index.html";
        }, 1000);

    } catch (err) {
        showError(err.message);
    } finally {
        setLoading(signupBtn, false);
    }
}

if (signupBtn) {
    signupBtn.addEventListener("click", signupUser);
}

// Enter Key for Signup (Safe Check)
if (signupEmail && signupPassword && confirmPassword) {
    [signupEmail, signupPassword, confirmPassword].forEach(input => {
        input.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                signupUser();
            }
        });
    });
}

// -------------------------------
// Google OAuth & Forgot Password
// -------------------------------
async function googleLogin() {
    if (!supabase) return;
    try {
        const { error } = await supabase.auth.signInWithOAuth({
            provider: "google",
            options: {
                redirectTo: window.location.origin
            }
        });
        if (error) throw error;
    } catch (err) {
        showError(err.message);
    }
}

if (googleLoginBtn) googleLoginBtn.addEventListener("click", googleLogin);
if (googleSignupBtn) googleSignupBtn.addEventListener("click", googleLogin);

async function forgotPassword() {
    if (!supabase) return;
    const email = prompt("Enter your registered email");
    if (!email) return;

    try {
        const { error } = await supabase.auth.resetPasswordForEmail(email, {
            redirectTo: window.location.origin + "/reset-password.html"
        });
        if (error) throw error;
        showSuccess("Password reset email sent successfully.");
    } catch (err) {
        showError(err.message);
    }
}

if (forgotPasswordBtn) {
    forgotPasswordBtn.addEventListener("click", function(e) {
        e.preventDefault();
        forgotPassword();
    });
}

// -------------------------------
// Logout Logic
// -------------------------------
async function logoutUser() {
    if (!supabase) return;
    try {
        const { error } = await supabase.auth.signOut();
        if (error) throw error;
        showSuccess("Logged Out Successfully");
        window.location.href = "index.html";
    } catch (err) {
        showError(err.message);
    }
}

// Event delegation handles logout button even if loaded late
document.addEventListener("click", (e) => {
    if (e.target && e.target.id === "logoutBtn") {
        logoutUser();
    }
});

// -------------------------------
// Global Auth State Listener
// -------------------------------
if (supabase) {
    supabase.auth.onAuthStateChange((event, session) => {
        console.log("Auth Event :", event);
        if (event === "SIGNED_OUT") {
            if (window.location.pathname.includes("dashboard.html")) {
                window.location.href = "index.html";
            }
        }
    });
}

console.log("✅ MakeMyFit Authentication Ready");