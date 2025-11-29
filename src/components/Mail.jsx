import React from "react";
import { FaArrowLeft } from "react-icons/fa";
import { FaCaretDown } from 'react-icons/fa';
import { MdDriveFileMoveOutline, MdMoreVert, MdOutlineArchive, } from 'react-icons/md';
import { RiArrowDropLeftLine, RiArrowDropRightLine, RiDeleteBin6Line, RiSpam2Line } from 'react-icons/ri';
import { BsFillKeyboardFill } from 'react-icons/bs';
import { IoArrowBack, IoMailUnreadOutline } from 'react-icons/io5';
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import { deleteDoc, doc } from "firebase/firestore";
import { db } from "../firebase";
import { motion } from "framer-motion";

const Mail = () => {
    const Navigate = useNavigate()
    const params = useParams();
    const { selectedEmail } = useSelector(store => store.appSlice)
    const deletemail = async (id) => {
        try {
            await deleteDoc(doc(db, "emails", id));
            Navigate("/")

        } catch (error) {
            console.log(error)
        }
    }
    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}

            className='bg-[#F8FAFD] w-[85%] flex-1 rounded-2xl p-3 md:p-6 max-w-full   '> 
            <div className='flex items-center justify-between p-2 hover:shadow-neutral-600   '>
                <div className=' flex gap-5   '>
                    <div onClick={() => Navigate('/')} className='flex  p-2 rounded-full hover:bg-gray-200 '>
                        <IoArrowBack size={20} />
                    </div>

                    <div className='flex p-2 rounded-full hover:bg-gray-200 '>
                        <MdOutlineArchive size={20} />

                    </div>

                    <div className='flex p-2 rounded-full hover:bg-gray-200 '>
                        < RiSpam2Line size={20} className='' />
                    </div>

                    <div onClick={() => deletemail(params.id)} className='flex p-2 rounded-full hover:bg-gray-200 '>
                        <RiDeleteBin6Line size={20} className='' />
                    </div>

                    <div className='flex p-2 rounded-full hover:bg-gray-200 '>
                        <IoMailUnreadOutline size={20} className='' />
                    </div>

                    <div className='flex p-2 rounded-full hover:bg-gray-200 '>
                        <MdDriveFileMoveOutline size={20} className='' />
                    </div>

                    <div className='flex p-2 rounded-full hover:bg-gray-200 '>
                        <MdMoreVert size={20} className='' />
                    </div>

                </div>

                <div className='flex items-center gap-2 text-gray-500 hover:cursor-pointer p-2  '>
                    <p className="text-xs"> 1-50 of 10000</p>

                    <div className="flex gap-2 items-center">
                        <button className=""> <RiArrowDropLeftLine size={24} /></button>
                        <button className=""> <RiArrowDropRightLine size={24} /> </button>
                    </div>

                    <div className='mt-1 ml-2'>
                        <BsFillKeyboardFill size={18} />
                    </div>

                    <div className='mt-1'>
                        <FaCaretDown size={18} />
                    </div>

                </div>


            </div>

            <div className="h-[90vh]  overflow-y-auto p-2 ">

                <div className="flex justify-between items-center p-3">

                    <div className="flex items-center gap-2">
                        <h1 className="text-xl font-medium">{selectedEmail?.subject}</h1>
                        <span className="rounded-md flex items-center bg-gray-200 px-2 text-xs ">inbox</span>

                    </div>
                    <div className="flex-none text-gray-400 my-3 px-5 ">
                        <p>{new Date(selectedEmail?.createdAt?.second * 1000).toUTCString()}</p>
                    </div>
                </div>
                <div className="text-gray-500 p-2 ">
                    <h1 className="text-gray-800" > {selectedEmail?.to}</h1>
                    <span className="flex items-center text-sm ">to me   <FaCaretDown size={15} className="mt-1 ml-1" /> </span>
                </div>
                <div className="my-10 px-2">
                    <p>{selectedEmail?.message}</p>

                </div>
            </div>



        </motion.div>
    )
}

export default Mail; 