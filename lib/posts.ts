import {
  addDoc,
  collection,
  serverTimestamp,
  doc,
  updateDoc,
  increment,
  query,
  where,
  orderBy,
  onSnapshot,
  deleteDoc,
} from "firebase/firestore"

import { db } from "./firebase"

import {
  getDocs,
} from "firebase/firestore"

export async function getPosts(liveId: string) {
  const q = query(
    collection(db, "posts"),
    where("liveId", "==", liveId),
    orderBy("createdAt", "desc")
  )

  const snapshot = await getDocs(q)

  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  }))
}


/* 投稿作成 */
export async function createPost(
  liveId: string,
  text: string,
  attributes: string[],
  uid: string
) {
  await addDoc(collection(db, "posts"), {
    liveId,
    text,
    attributes,
    likes: 0,
    createdAt: serverTimestamp(),
    createdBy: uid,
  })

  // livesの投稿数を+1
  await updateDoc(doc(db, "lives", liveId), {
    postsCount: increment(1),
  })
}

/* 🔥 投稿リアルタイム購読 */
export function subscribePosts(liveId: string, callback: any) {
  const q = query(
    collection(db, "posts"),
    where("liveId", "==", liveId),
    orderBy("createdAt", "desc")
  )

  return onSnapshot(q, (snapshot) => {
    callback(
      snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }))
    )
  })
}
/* 投稿削除 */
export async function deletePost(postId: string, liveId: string) {
  // ① postsから削除
  await deleteDoc(doc(db, "posts", postId))

  // ② livesの投稿数を-1
  await updateDoc(doc(db, "lives", liveId), {
    postsCount: increment(-1),
  })
}

