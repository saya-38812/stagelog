import {
    doc,
    setDoc,
    deleteDoc,
    getDoc,
    collection,
    query,
    where,
    getDocs,
    serverTimestamp,
  } from "firebase/firestore"
  
  import { db } from "./firebase"
  
  /* ⭐ お気に入り追加 */
  export async function addFavorite(uid: string, liveId: string) {
    await setDoc(doc(db, "favorites", `${uid}_${liveId}`), {
      uid,
      liveId,
      createdAt: serverTimestamp(),
    })
  }
  
  /* ⭐ お気に入り削除 */
  export async function removeFavorite(uid: string, liveId: string) {
    await deleteDoc(doc(db, "favorites", `${uid}_${liveId}`))
  }
  
  /* ⭐ お気に入り済みか */
  export async function isFavorite(uid: string, liveId: string) {
    const snap = await getDoc(doc(db, "favorites", `${uid}_${liveId}`))
    return snap.exists()
  }
  
  /* ⭐ お気に入り一覧取得 */
  export async function getFavorites(uid: string) {
    const q = query(collection(db, "favorites"), where("uid", "==", uid))
    const snapshot = await getDocs(q)
  
    return snapshot.docs.map((doc) => doc.data())
  }
  
  