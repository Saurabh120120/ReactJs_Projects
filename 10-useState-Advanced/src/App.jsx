import React from 'react'
import { useState } from 'react'

const App = () => {
   const [num,setNum]=useState({user:'Saurabh',age:25});

   

   const btnClicked=()=>{
    const newNum={...num};
    newNum.user='Gaurav'
    setNum(newNum)
   }
   
 
 
   return (
    <div>
      <h1>{num.user}</h1>
      <button onClick={btnClicked}>Click</button>
    </div>
  )
}

export default App
