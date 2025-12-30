import React from 'react'

const RightCardContent = (props) => {
  return (
     <div className='absolute top-0 left-0 h-full w-full p-5 flex flex-col justify-between'>
            <h2 className='bg-white text-2xl font-bold rounded-full h-10 w-10 flex justify-center items-center'>{props.id+1}</h2>
            <div>
                <p className='text-lg leading-normal text-white mb-10'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Eligendi, distinctio.</p>
            <div className='flex justify-between'>
                <button style={{backgroundColor:props.color}}  className='text-white font-medium px-5 py-2 rounded-full cursor-pointer'>{props.tag}</button>
                <button style={{backgroundColor:props.color}} className=' text-white font-medium px-3 py-2 rounded-full cursor-pointer'><i className="ri-arrow-right-line"></i></button>
            </div>
            </div>

        </div>
  )
}

export default RightCardContent
