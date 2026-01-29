import { addDoc, collection, serverTimestamp } from "firebase/firestore"
import { db } from "./firebase"

/* ライブスレッド申請（pending作成） */
export async function requestLiveThread(
  artist: string,
  date: string,
  uid: string
) {
  await addDoc(collection(db, "lives"), {
    artist,
    date,
    venue: "",
    tourName: "",
    status: "pending",
    createdBy: uid,
    createdAt: serverTimestamp(),
  })
}
import { getDocs, query, where } from "firebase/firestore"

export async function getApprovedLives() {
  const q = query(
    collection(db, "lives"),
    where("status", "==", "approved")
  )

  const snapshot = await getDocs(q)

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }))
}

import { doc, getDoc } from "firebase/firestore"

/* ライブ1件取得 */
export async function getLive(liveId: string) {
  const snap = await getDoc(doc(db, "lives", liveId))

  if (!snap.exists()) return null

  return {
    id: snap.id,
    ...snap.data(),
  }
}


