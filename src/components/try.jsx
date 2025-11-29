import React, { useEffect, useState } from 'react'
import { IoSettingsOutline } from "react-icons/io5";
import { SiGooglegemini } from "react-icons/si";
import { RxHamburgerMenu } from "react-icons/rx";
import { AiOutlineQuestionCircle } from "react-icons/ai";
import { MdApps } from "react-icons/md";
import { IoIosSearch } from "react-icons/io";
import { useDispatch, useSelector } from 'react-redux';
import { setSearchtext, setAuthUser } from '../redux/appSlice';
import { AnimatePresence, motion } from 'framer-motion';
import Avatar from 'react-avatar';
import { signOut } from 'firebase/auth';
import { auth } from '../firebase';

const Navbar = ({ onMenuClick }) => {
  const [searchInput, setSearchInput] = useState('');
  const [toggle, setToggle] = useState(false);
  const { authUser } = useSelector(store => store.appSlice);
  const dispatch = useDispatch();

  const signOutHandler = () => {
    signOut(auth)
      .then(() => dispatch(setAuthUser(null)))
      .catch(err => console.log(err));
  };

  useEffect(() => {
    dispatch(setSearchtext(searchInput));
  }, [searchInput]);

  return (
    <div className='flex justify-between bg-[#F8FAFD] items-center h-16 px-4'>
      {/* Left Section */}
      <div className='flex items-center gap-4 w-full'>
        
        {/* Hamburger button for sidebar */}
        <div
          onClick={onMenuClick}
          className='rounded-full p-2 hover:bg-gray-200 cursor-pointer'
        >
          <RxHamburgerMenu size={20} />
        </div>

        {/* Logo */}
        <div className='flex items-center gap-2'>
          <img
            className='w-8'
            src="https://mailmeteor.com/logos/assets/PNG/Gmail_Logo_512px.png"
            alt="gmail-logo"
          />
          <h1 className='text-2xl font-light text-gray-700 hidden sm:block'>Gmail</h1>
        </div>

        {/* Search Box */}
        <div className='flex items-center px-2 py-2 gap-2 bg-[#E9EEF6] rounded-full w-[60%] sm:w-[50%]'>
          <IoIosSearch size={22} className='text-gray-700 mt-1' />
          <input
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder='Search mail'
            className='bg-[#E9EEF6] outline-none text-lg w-full'
          />
        </div>
      </div>

      {/* Right Section */}
      <div className='hidden sm:flex items-center gap-5'>
        <AiOutlineQuestionCircle size={24} />
        <IoSettingsOutline size={24} />
        <SiGooglegemini size={24} />
        <MdApps size={24} />

        {/* Avatar + Logout */}
        <div className='relative'>
          <Avatar
            onClick={() => setToggle(!toggle)}
            className='cursor-pointer'
            size="35"
            round={true}
            src={authUser?.photoURL}
          />
          <AnimatePresence>
            {toggle && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.1 }}
                className='absolute right-0 mt-2 rounded-md z-20 bg-white shadow-lg'
              >
                <p
                  onClick={signOutHandler}
                  className='px-4 py-2 hover:bg-gray-100 cursor-pointer'
                >
                  Logout
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        
      </div>
    </div>
  );
};

export default Navbar;


<div className={`${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
                fixed md:static md:translate-x-0 
                transition-all duration-300 
                w-64 h-screen bg-[#F8FAFD]`}>
   w-[15%] h-screen bg-[#F8FAFD]



   app.jsx-->(

    <div className='w-screen h-screen '>
      {
        !authUser ?
          (<Login />)
          : (
            <>
              <Navbar/>
              <RouterProvider router={router} />
              <div className='w-[30%] z-10 bottom-0 right-20 absolute '>
                <SendEmail />
              </div>
            </>
          )
      }

    </div>
  )</div>



