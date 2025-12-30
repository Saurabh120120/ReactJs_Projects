import { useEffect } from "react";
import { useState } from "react"


const App = () => {
  
  const [num,setNum]=useState(0);

  const [num2,setNum2]=useState(10);

  useEffect(function(){
    console.log('loading....');
    
  },[num])

  return (
    <div>
      <h4>{num}</h4>
      <button onClick={()=>{
        setNum(num+1)
      }}>Click</button>
      <h4>{num2}</h4>
      <button onClick={()=>
        setNum2(num2+10)
      }>Click</button>
    </div>
  )
}

export default App

