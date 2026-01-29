//Googleログイン

import { signInWithPopup, GoogleAuthProvider } from "firebase/auth"
import { auth } from "./firebase"

export async function googleLogin() {
  const provider = new GoogleAuthProvider()
  await signInWithPopup(auth, provider)
  console.log("✅ Logged in with Google")
}
