import { signInWithPopup } from 'firebase/auth'
import React from 'react'
import GoogleButton from 'react-google-button'
import { auth, provider } from '../firebase'
import { useDispatch } from 'react-redux'
import { setAuthUser } from '../redux/appSlice'

const Login = () => {
  const dispatch = useDispatch();

  const signInWithGoogle = async () => {
    try {
      const result = await signInWithPopup(auth, provider);
      dispatch(setAuthUser({
        email: result.user.email,
        displayName: result.user.displayName,
        photURL: result.user.photoURL
      }))

    } catch (error) {
      console.log(error)

    }

  }
  return (
    <div className='h-screen p-4 w-screen flex items-center justify-center  bg-gray-200 '>
      <div className='p-10 flex flex-col rounded-2xl items-center bg-white gap-2  shadow-lg w-full max-w-sm'>

        <h1 className='text-center text-xl font-bold mb-5 '> LOGIN</h1>
        <GoogleButton className='rounded-md' onClick={signInWithGoogle} />
      </div>
    </div>
  )
}

export default Login;