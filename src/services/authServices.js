import { auth } from "../api/firebase"
import { signInWithEmailAndPassword, signOut } from "firebase/auth"

export const loginUser = (email, password) =>
  signInWithEmailAndPassword(auth, email, password)

export const logoutUser = () => signOut(auth)
