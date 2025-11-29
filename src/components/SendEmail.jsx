import React, { useState } from 'react'
import { RxCross2 } from 'react-icons/rx'
import { useDispatch, useSelector } from 'react-redux'
import { setOpen } from '../redux/appSlice'
import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase'



const SendEmail = () => {
  const [formData, setFormData] = useState({
    Recipients: "",
    Subject: "",
    message: ""
  });
  const open = useSelector(store => store.appSlice.Open)
  const dispatch = useDispatch()

  const changeHandler = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }
  const submitHandler = async (e) => {
    e.preventDefault();
    await addDoc(collection(db, "emails"), {
      to: formData.Recipients,
      subject: formData.Subject,
      message: formData.message,
      createdAt: serverTimestamp()

    })
    dispatch(setOpen(false));
    setFormData({                   
      Recipients: "",
      Subject: "",
      message: "",

    })
  }

  return (
    <div className={`${open ? 'block' : 'hidden'} bg-white shadow-xl  shadow-slate-400 rounded-t-md fixed bottom-0  right-0 md:right-10 md:bottom-5 md:w-[30%] w-full`}>
      <div className='flex px-3 py-2 bg-[#F2F6FC] items-center justify-between rounded-t-md'>
        <h1>New Message</h1>
        <div onClick={() => dispatch(setOpen(false))} className='hover:bg-gray-200 cursor-pointer rounded-full p-2  '>
          <RxCross2 />
        </div>
      </div>

      <form onSubmit={submitHandler} className='flex-col flex gap-2 p-3 '>
        <input type="text" required={true} onChange={changeHandler} value={formData.Recipients} name='Recipients' placeholder='Recipients' className='outline-none py-1' />
        <input type="text" required={true} onChange={changeHandler} value={formData.Subject} name='Subject' placeholder='subject' className='outline-none py-1' />
        <textarea name="message" required={true} placeholder='message' onChange={changeHandler} value={formData.message} cols={30} rows={10} className='outline-none'></textarea>
        <button type='submit' className='w-fit py-1 font-medium px-4 bg-blue-700 rounded-full text-white  hover:shadow-lg hover:scale-105 '>send</button>


      </form>

    </div>
  )
}

export default SendEmail