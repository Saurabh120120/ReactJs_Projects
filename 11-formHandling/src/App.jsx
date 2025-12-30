import React from 'react'

const App = () => {

  const submitForm=(e)=>{
    e.preventDefault();  //prevent default behaviour of methods...

    console.log("Form Submitted...");
    
  }
  return (
    <div>
      <form onSubmit={(e)=>{
        submitForm(e)
      }}>
        <input type="text" placeholder='Enter Your Name' />
        <button>Submit</button>
      </form>
    </div>
  )
}

export default App
