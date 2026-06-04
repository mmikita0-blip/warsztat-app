import { useState, useEffect, useCallback } from 'react'
import {
  collection, onSnapshot, addDoc, updateDoc,
  deleteDoc, doc, serverTimestamp, query, orderBy,
} from 'firebase/firestore'
import { db } from './firebase'

const COL = 'orders'

export function useOrders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError]   = useState(null)

  // Nasłuchuj zmian w Firestore na żywo
  useEffect(() => {
    const q = query(collection(db, COL), orderBy('createdAt', 'desc'))
    const unsub = onSnapshot(
      q,
      snapshot => {
        setOrders(snapshot.docs.map(d => ({ id: d.id, ...d.data() })))
        setLoading(false)
      },
      err => {
        console.error(err)
        setError(err.message)
        setLoading(false)
      }
    )
    return unsub
  }, [])

  const addOrder = useCallback(async (order) => {
    const { id: _localId, ...data } = order
    await addDoc(collection(db, COL), {
      ...data,
      createdAt: serverTimestamp(),
    })
  }, [])

  const updateOrder = useCallback(async (id, patch) => {
    await updateDoc(doc(db, COL, id), patch)
  }, [])

  const deleteOrder = useCallback(async (id) => {
    await deleteDoc(doc(db, COL, id))
  }, [])

  return { orders, loading, error, addOrder, updateOrder, deleteOrder }
}
