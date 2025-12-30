import React from 'react'
import { useState } from 'react';

const App = () => {

  const [title,setTitle]= useState('');

  const formSubmit=(e)=>{
    e.preventDefault();
    console.log("Form Submitted by" ,title);
    SVGTextPositioningElement()
    
  }
  return (
    <div>
      <form onSubmit={(e)=>{
        formSubmit(e)
        
       }} >
        <input type="text" placeholder='Enter Your Name' 
        value={title} 
        onChange={(e)=>{
          setTitle(e.target.value)
          }} />
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App
