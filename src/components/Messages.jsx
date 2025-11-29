import React, { useEffect, useState } from 'react'
import Message from './Message'
import { collection, onSnapshot, orderBy, query } from 'firebase/firestore'
import { db } from '../firebase'
import { useDispatch, useSelector } from 'react-redux'
import { setEmails } from '../redux/appSlice'
import { setselectedEmail } from '../redux/appSlice'
import store from '../redux/store'


const Messages = () => {

  const dispatch = useDispatch()
  const { searchText, emails } = useSelector(store => store.appSlice)
  const [tempmail, setTempmail] = useState(emails);

  useEffect(() => {
    const q = query(collection(db, "emails"), orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const allEmails = snapshot.docs.map((doc) => ({ ...doc.data(), id: doc.id }));
      dispatch(setEmails(allEmails))

    })
    return () => unsubscribe();
  }, [])


  useEffect(() => {
    const filterEmail = emails?.filter((email) => {
      return email?.Subject?.toLowerCase().includes(searchText.toLowerCase()) || email?.to?.toLowerCase().includes(searchText.toLowerCase()) || email?.message?.toLowerCase().includes(searchText.toLowerCase())
    })
    setTempmail(filterEmail)
  }, [searchText, emails]);

  return (
    <div className=''>
      {
        tempmail && tempmail?.map((email) => <Message key={email.id} email={email} />)
      }


    </div>
  )
}

export default Messages;