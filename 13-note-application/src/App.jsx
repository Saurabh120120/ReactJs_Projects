import React, { useState } from 'react'
import { X } from 'lucide-react';

const App = () => {

  const [title,setTitle]=useState('')
  const [detail,setDetail]=useState('')

  const [task,setTask]=useState([])

  const submitHandler=(e)=>{
    e.preventDefault()

    const copyTask=[...task];

    copyTask.push({title,detail})

    setTask(copyTask)
    
    setTitle('')
    setDetail('')
    
  }

  const deleteNote=(idx)=>{

    const copyTask=[...task];

    copyTask.splice(idx,1)
    setTask(copyTask)


  }

  

  return (
    <div className='h-screen lg:flex  bg-black text-white'>
      
      <form  onSubmit={(e)=>{
          submitHandler(e)
        }} className='flex lg:w-1/2 items-start flex-col gap-4 p-10'>
        
        <h1 className='text-xl font-bold'>Add Notes</h1>
        
        {/* PEHLA INPUT FOR HEADING */}
        <input 
        type="text"
         placeholder='Enter Note' 
        className='px-5 w-full py-2 border-2 outline-none rounded'
        value={title}
        onChange={(e)=>{
          setTitle(e.target.value)
        }}
        />

        {/* DETAILED WALA INPUT */}
        <textarea
        type="text"
        className='px-5 py-2 h-32  w-full border-2 items-start flex-row outline-none rounded' placeholder='Enter Details'
        value={detail}
        onChange={(e)=>{
          setDetail(e.target.value)
        }}
        />

        <button className='active:scale-95 px-5 py-2 border rounded bg-white text-black w-full'>Add Notes
        </button>
        
        <div>
          <img className='bg-contain mt-10 h-40 w-50 items-center' src="https://fastpng.com/images/file/death-note-death-note-kira-writing-hd-png-download-5ssacizwfmhgtylp.png"/>
        </div>
        
        {/* active:bg-gray-400 */}
      </form>
      <div className='lg:w-1/2 lg:border-l-2 p-10 gap-4'>
        <h1 className='text-xl font-bold'>Recent Notes</h1>
        <div className='flex flex-wrap items-start justify-items-start gap-5 mt-5 overflow-auto h-[90%]'>
           {task.map(function(elem,idx){
            return <div key={idx} className="relative h-52 w-40 bg-cover rounded-2xl bg-[url('https://png.pngtree.com/background/20210717/original/pngtree-yellow-vintage-note-paper-background-with-stripes-picture-image_1411335.jpg')] text-black py-7 px-4 overflow-auto ">
              <h2 className='absolute right-3 bg-white cursor-pointer'><X size={18} color="#fa0505" strokeWidth={3} onClick={()=>{
                deleteNote(idx)
              }} /></h2>
              <h3 className='leading-tight text-xl font-bold'>{elem.title}</h3>
              <p className='mt-2 leading-tight font-medium text-gray-500 text-shadow-2xs'>{elem.detail}</p>
           </div>
           })}
           </div>
        </div>
      </div>
  
  )
}

export default App
