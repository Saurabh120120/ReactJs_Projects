import React from 'react'
import { useNavigate } from 'react-router'


const Navbar2 = () => {

    const navigate =useNavigate()
  return (
    <div className='bg-cyan-800 px-2 py-2'>
       <button onClick={()=>{
        navigate('/')
       }} className='bg-amber-500 px-2 py-2 rounded cursor-pointer active:scale-95 m-2'>Return to Home</button>
         <button onClick={()=>{
            navigate(-1)
         }} className='bg-blue-500 px-2 py-2 rounded cursor-pointer active:scale-95 m-2'>Back</button>
          <button onClick={()=>{
            navigate(+1)
          }} className='bg-red-900 px-2 py-2 rounded cursor-pointer active:scale-95 m-2'>Next</button>
    </div>
  )
}

export default Navbar2
