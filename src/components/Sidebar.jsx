 import React, { useState } from 'react'
import { IoIosAdd } from 'react-icons/io';
import { MdInbox, MdOutlineDrafts, MdOutlineEdit, MdOutlineKeyboardArrowDown, MdOutlineWatchLater, MdStar } from "react-icons/md";
import { TbSend2 } from 'react-icons/tb';
import { setOpen } from '../redux/appSlice';
import { useDispatch, useSelector } from 'react-redux';

const sidebarItems = [
  {
    icon: <MdInbox />,
    text: 'inbox'
  },
  {
    icon: <MdStar />,
    text: 'starred'
  },
  {
    icon: <MdOutlineWatchLater />,
    text: 'snoozed'
  },

  {
    icon: <TbSend2 />,
    text: 'send'
  },
  {
    icon: <MdOutlineDrafts />,
    text: 'drafts'
  },

]

const Sidebar = () => {

  const isSidebarOpen = useSelector((store) => store.appSilice);

  const dispatch = useDispatch();


  return (
    <div className={`${isSidebarOpen ? 'translate-x-0' : 'translate-x-full'} fixed md:static md:translate-x-0 transition-all duration-300  w-64 h-screen bg-[#F8FAFD]`}>

      <div className='p-3'>

        <button onClick={() => dispatch(setOpen(true))} className=' px-4 py-3 flex gap-3 text-xl hover:shadow-xl bg-[#C2E7FF] rounded-2xl'>
          <MdOutlineEdit className='mt-1' size={26} />  Compose</button>

      </div>

      <div className='text-gray-900'>

        <div className=' items-center gap-5 p-5'>
          {
            sidebarItems.map((item, index) => {
              return (
                <div key={index} className='flex pl-3 cursor-pointer items-center gap-5  hover:bg-gray-200 rounded-2xl py-2'>
                  <p>{item.icon}</p>
                  <p>{item.text}</p>
                </div>

              )

            }
            )}
          <div className=' flex pl-3 cursor-pointer items-center gap-4 py-2'>
            <MdOutlineKeyboardArrowDown />
            <span>more</span>

          </div>
          <div className='flex justify-between items-center mt-3 p-2 font-medium '>
            <p>Labels</p>
            <span className='mt-1 font-medium'>        <IoIosAdd size={20} /> </span>


          </div>
        </div>

      </div>

    </div>
  )
}

export default Sidebar;