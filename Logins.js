// 1. Popup Timer (Appears after 25 seconds)
setTimeout(() => {
    const popup = document.getElementById('loginPopup');
    const card = document.getElementById('popupCard');
    
    // Check if user is already logged in (optional check)
    if (!localStorage.getItem('popupClosed')) {
        popup.classList.remove('opacity-0', 'pointer-events-none');
        card.classList.remove('scale-90');
    }
}, 25000); // 25000ms = 25 seconds

// 2. Close Popup Function
function closePopup() {
    const popup = document.getElementById('loginPopup');
    popup.classList.add('opacity-0', 'pointer-events-none');
    // Save to localStorage so it doesn't annoy the user on every page refresh
    localStorage.setItem('popupClosed', 'true');
}

// 3. Firebase Google Login Integration
import { getAuth, signInWithPopup, GoogleAuthProvider } from "https://www.gstatic.com/firebasejs/10.0.0/firebase-auth.js";

const auth = getAuth();
const provider = new GoogleAuthProvider();

document.getElementById('googleLoginBtn').addEventListener('click', () => {
    signInWithPopup(auth, provider)
        .then((result) => {
            console.log("Logged in:", result.user);
            closePopup(); // Close popup on success
        }).catch((error) => {
            console.error("Login Error:", error.message);
        });
});