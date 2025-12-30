import React from 'react'

const App = () => {

  function Mouse(){
    console.log("Mouse Entered...");
    
  }
  return (
    <div>
      <button className='btn' onClick={()=>{
        console.log("Saurabh...");
        
      }}>Click Me</button>

      <button onMouseEnter={Mouse}>Mouse</button>
    </div>
  )
}

export default App
