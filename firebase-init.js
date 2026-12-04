// Shared setup used by every Telecast page. The Firebase library loads from Google's CDN.
import { initializeApp } from 'https://www.gstatic.com/firebasejs/12.13.0/firebase-app.js';
import { getAuth } from 'https://www.gstatic.com/firebasejs/12.13.0/firebase-auth.js';
import { getFirestore } from 'https://www.gstatic.com/firebasejs/12.13.0/firebase-firestore.js';
import { firebaseConfig } from './firebase-config.js';

export { initializeApp, getAuth, firebaseConfig };
export {
  signInWithEmailAndPassword, signOut, onAuthStateChanged, createUserWithEmailAndPassword, sendPasswordResetEmail,
} from 'https://www.gstatic.com/firebasejs/12.13.0/firebase-auth.js';
export {
  collection, doc, getDoc, getDocs, setDoc, updateDoc, deleteDoc, onSnapshot,
  query, where, orderBy, limit, writeBatch, serverTimestamp, Timestamp, arrayUnion,
} from 'https://www.gstatic.com/firebasejs/12.13.0/firebase-firestore.js';

export const configured = !String(firebaseConfig.apiKey).startsWith('PASTE');
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const STATUSES = ['Available', 'Busy', 'Not Available', 'Off Campus'];
export const key = s => s.replace(/ /g, '');
export const esc = s => { const d = document.createElement('div'); d.textContent = s ?? ''; return d.innerHTML; };
export const toDate = t => (t && t.toDate ? t.toDate() : new Date());
export const clock = t => toDate(t).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
export const nice = e => {
  const c = (e && e.code) || '';
  if (c === 'permission-denied') return 'Not allowed. The teacher may have changed status, or you need to log in again.';
  if (/invalid-credential|wrong-password|user-not-found|invalid-email|missing-password/.test(c)) return 'Wrong email or password.';
  if (/too-many/.test(c)) return 'Too many attempts. Please wait a few minutes.';
  if (/email-already-in-use/.test(c)) return 'That email already has an account.';
  if (/weak-password/.test(c)) return 'Password is too weak (use 8 or more characters).';
  return (e && e.message) || 'Something went wrong.';
};
export function setupBanner() {
  if (configured) return;
  document.body.insertAdjacentHTML('afterbegin', '<div class="banner" style="margin:0;border-radius:0">Setup needed: paste your Firebase settings into <b>public/firebase-config.js</b>, then deploy again.</div>');
}
