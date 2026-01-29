import {
    collection,
    getDocs,
    query,
    where,
    doc,
    updateDoc,
  } from "firebase/firestore"
  import { db } from "./firebase"
  
  /* pendingライブ一覧取得 */
  export async function getPendingLives() {
    const q = query(
      collection(db, "lives"),
      where("status", "==", "pending")
    )
  
    const snapshot = await getDocs(q)
  
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }))
  }
  
  /* 承認処理 */
  export async function approveLive(
    liveId: string,
    venue: string,
    tourName: string
  ) {
    const ref = doc(db, "lives", liveId)
  
    await updateDoc(ref, {
      venue,
      tourName,
      status: "approved",
      postsCount: 0,
      likesCount: 0,
    })
  }
  