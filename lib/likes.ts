import {
    doc,
    getDoc,
    setDoc,
    deleteDoc,
    updateDoc,
    increment,
  } from "firebase/firestore"
  
  import { db } from "./firebase"
  
  /* ❤️ 自分がいいね済みか判定 */
  export async function hasLiked(postId: string, uid: string) {
    const likeId = `${uid}_${postId}`
    const likeRef = doc(db, "likes", likeId)
  
    const snap = await getDoc(likeRef)
    return snap.exists()
  }
  
  /* ❤️ いいねtoggle（ライブ総数も更新） */
  export async function toggleLike(
    postId: string,
    uid: string,
    liveId: string
  ) {
    const likeId = `${uid}_${postId}`
  
    const likeRef = doc(db, "likes", likeId)
    const postRef = doc(db, "posts", postId)
    const liveRef = doc(db, "lives", liveId)
  
    const snap = await getDoc(likeRef)
  
    if (snap.exists()) {
      // 🔥 解除
      await deleteDoc(likeRef)
  
      // 投稿likes -1
      await updateDoc(postRef, {
        likes: increment(-1),
      })
  
      // ライブ総likes -1
      await updateDoc(liveRef, {
        likesCount: increment(-1),
      })
    } else {
      // 🔥 いいね追加
      await setDoc(likeRef, {
        uid,
        postId,
      })
  
      // 投稿likes +1
      await updateDoc(postRef, {
        likes: increment(1),
      })
  
      // ライブ総likes +1
      await updateDoc(liveRef, {
        likesCount: increment(1),
      })
    }
  }
  