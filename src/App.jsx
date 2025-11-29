import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar';
import Inbox from './components/Inbox';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Body from './components/Body';
import Mail from './components/Mail';
import SendEmail from './components/SendEmail';
import Login from './components/Login';
import { useDispatch, useSelector } from 'react-redux';
import { auth } from './firebase';
import { setAuthUser } from './redux/appSlice';

const router = createBrowserRouter([
  {
    path: "/",
    element: <Body />,
    children: [
      {
        path: "/",
        element: <Inbox />,

      },
      {
        path: '/mail/:id',
        element: <Mail />,
      }
    ]

  }
])

const App = () => {
 
  const { authUser, isLoading } = useSelector(store => store.appSlice);
  const dispatch = useDispatch();



  useEffect(() => {

    const unsubscirbe = auth.onAuthStateChanged((user) => {

      if (user) {
        dispatch(setAuthUser({
          displayName: user.displayName,
          email: user.email,
          photoURL: user.photoURL,
        }))

      } else {
        dispatch(setAuthUser(null));
      }

    },[]);
    return () => unsubscirbe()
  }, [dispatch])

  if (isLoading) {
    return <div className="flex justify-center items-center h-screen"><p>Loading...</p></div>
  }

  return (

    <div className='w-screen h-screen overflow-hidden  '>
      {
        !authUser ?
          (<Login />)
          : (
            <>
              <Navbar/>
              <RouterProvider router={router} />
              <div className=' absolute w-[30%] bottom-0 right-20 z-10  '>
                <SendEmail />
              </div>
            </>
          )
      }

    </div>
  )
}

export default App;  