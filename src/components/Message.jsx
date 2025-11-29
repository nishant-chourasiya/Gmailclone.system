import React from 'react'
import { Md10K, MdCropSquare, MdStar } from 'react-icons/md'
import { RiStarLine } from 'react-icons/ri'
import { useDispatch } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { setselectedEmail } from '../redux/appSlice'
import { motion } from 'framer-motion'

const Message = ({ email }) => {
    const navigate = useNavigate();
    const dispatch = useDispatch()
    const openMail = () => {
        dispatch(setselectedEmail(email))
        navigate(`/mail/${email.id}`)

    }

    return (
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
             onClick={openMail}
             className='hover:border-gray-500 '>
            <div className='flex items-center w-screen  hover:shadow-lg hover:text-gray-800 cursor-pointer group border-b border-gray-200 '>
                <div className='p-2 text-gray-400 group-hover:text-gray-800 transition-colors '>
                    <MdCropSquare className='w-5 h-4 ' />
                </div>
                <div className='p-2 text-gray-400 group-hover:text-gray-800 transition-colors '>
                    <RiStarLine className='w-5 h-4 ' />
                </div>
                <div className='font-semibold '>
                    <h1 className=''>{email?.to}</h1>
                </div>
                <div className='p-2 flex-1 max-w-full  text-gray-600'>

                    <p className='max-w-full'> {email?.message} </p>

                </div>
                <div className='text-sm text-gray-600 '>

                      <p>{new Date(email?.createdAt?.seconds * 1000).toUTCString()}</p>
                </div>

            </div>





        </motion.div>
    )
}

export default Message;