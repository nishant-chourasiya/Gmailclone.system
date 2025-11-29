import React, { useState } from 'react'
import { IoIosPricetag } from "react-icons/io";
import { FaUserFriends } from "react-icons/fa";
import { FaCaretDown } from 'react-icons/fa';
import { MdCropSquare, MdInbox, MdMoreVert, MdRefresh } from 'react-icons/md';
import { CiCircleInfo } from 'react-icons/ci';
import Messages from './Messages';
import { RiArrowDropLeftLine, RiArrowDropRightLine } from 'react-icons/ri';
import { BsFillKeyboardFill } from 'react-icons/bs';


const mailtype = [
    {
        icon: <MdInbox />,
        text: 'primary'
    },
    {
        icon: < IoIosPricetag />,
        text: 'promotion'
    },
    {
        icon: <FaUserFriends />,
        text: 'social'
    },
    {
        icon: <CiCircleInfo className='' />,
        text: 'update'
    }

]
const Inbox = () => {
    const [mailtypeselection, setmailtypeselection] = useState(0)

    return (
        <div className=' flex-1 rounded-xl  mx-2 md:mx-5 w-full p-2 md:p-6 overflow-auto px-4 py-2 text-sm  md:w-60  '> 
            <div className='flex items-center justify-between px-5  '>
                <div className=' flex items-center gap-4 py-2 p-2 '>
                    <div className='flex items-center gap-2'>

                        <MdCropSquare size={20} />
                        <FaCaretDown size={17} />
                    </div>

                    <div className='flex items-center gap-3 hover:bg-gray-100 p-1 rounded-full'>
                        <MdRefresh size={20} />
                    </div>
                    <div className='hover:bg-gray-100 p-1 rounded-full'>
                        <MdMoreVert size={20} />

                    </div>
                </div>

                <div className='flex items-center gap-2 text-gray-500 hover:cursor-pointer p-2'>
                    <p> 1-50 of 10000</p>
                    <div className='mt-1 gap-2 flex '>0
                        <RiArrowDropLeftLine size={24} />
                    </div>
                    <div className='mt-1'>
                        <RiArrowDropRightLine size={24} />
                    </div>
                    <div className='mt-1 ml-5'>
                        <BsFillKeyboardFill size={18} />


                    </div>
                    <div className='mt-1'>
                         <FaCaretDown size={18} />

                    </div>

                </div>

            </div>
            <div className=' h-full w-full '>

                <div className=' flex items-center gap-3'>
                    {
                        mailtype.map((item, idx) => {
                            return (
                                <button
                                    key={idx}
                                    onClick={() =>
                                        setmailtypeselection(idx)
                                    }
                                    className={`px-4 py-2 text-md w-60 md:px-8 md:py-3 flex md:w-60 items-center gap-5 hover:bg-gray-100 rounded-md ${mailtypeselection == idx ? 'border-b-4 border-b-blue-500 text-blue-500' : 'border-b-4 border-b-transparent '}`}>
                                    {item.icon}
                                    {item.text}
                                </button>
                            )
                        })
                    }

                </div >

                <Messages />

            </div>
        </div>
    )
}

export default Inbox;