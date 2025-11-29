
import { IoSettingsOutline } from "react-icons/io5";
import { SiGooglegemini } from "react-icons/si";
import { RxHamburgerMenu } from "react-icons/rx";
import { AiOutlineQuestionCircle } from "react-icons/ai";
import { MdApps } from "react-icons/md";
import { IoIosSearch } from "react-icons/io";
import { useDispatch, useSelector } from 'react-redux';
import { setSearchtext, setAuthUser, togglesidebar } from '../redux/appSlice';
import { animate, AnimatePresence, motion } from 'framer-motion';
import Avatar from 'react-avatar';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';
import store from '../redux/store';
import React, { useEffect, useState } from 'react'


const Navbar = () => {
 
  const [Searchinput, setSearchInput] = useState('');
  const [toggle, setToggle] = useState(false)
  const {  authUser } = useSelector(store => store.appSlice);
  const dispatch = useDispatch();

  // const Handlemenuclick = ()=>{
  //   dispatch(togglesidebar());
  //   console.log("hi")
  // }

  const signOutHandler = () => {

    signOut(auth).then(() => {
      dispatch(setAuthUser(null))
    })
      .catch((err) => {
        console.log(err)
      })
  }

  useEffect(() => {
    dispatch(setSearchtext(Searchinput))

  }, [Searchinput])

  return (
    <div className='flex justify-between bg-[#F8FAFD] items-center h-16 mx-3'>
      <div className='flex items-center w-full  gap-10 '>
        <div className='flex items-center gap-3 m-5 '>

          <div className=' rounded-full p-3 hover:bg-gray-200 cursor-pointer'>
            <RxHamburgerMenu size={'20'}  onClick={() => dispatch(togglesidebar())} />
          </div>
          <img className='size-5 w-8  ' src="https://mailmeteor.com/logos/assets/PNG/Gmail_Logo_512px.png" alt="gmail-logo" />
          <h1 className='text-2xl font-light text-gray-700'>Gmail</h1>

        </div>
        <div className='flex items-center ml-5 justify-between w-[85%] '>
          <div className='flex items-center px-2 py-2 gap-2 bg-[#E9EEF6] overflow-hidden rounded-full w-[55%]  '>
            <IoIosSearch size="24" className='text-gray-700  mt-1 ' />
            <input
              type="text"
              value={Searchinput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder='search mail'
              className='bg-[#E9EEF6] outline-none text-xl w-full  '
            />

          </div>

          <div className=' flex items--center justify-between gap-2  '>

            <div className='flex items-center justify-between gap-10'>
              <AiOutlineQuestionCircle size={24} className="hover:bg-gray-300  rounded-2xl" />
              <IoSettingsOutline size={24}  className="hover:bg-gray-300  rounded-2xl" />
              <SiGooglegemini size={24}  className="hover:bg-gray-300  rounded-2xl" />
              <MdApps size={24}  className="hover:bg-gray-300  rounded-2xl" />

              <div className='h-12 relative w-10 mt-2'>
                <Avatar onClick={() => setToggle(!toggle)} className='rounded-full mt-1 cursor-pointer' size="20" src={ authUser?.photoURL} />
                <AnimatePresence>
                  {
                    toggle && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        transition={{ duration: 0.1 }}
                        className='absolute right-2 rounded-md z-20 bg-white shadow-lg'
                      >
                        <p onClick={signOutHandler} className='p-2 underline-offset-1'>Logout</p>

                      </motion.div>)
                  }
                </AnimatePresence>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  )
}

export default Navbar; 