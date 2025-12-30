import axios from 'axios'
import { useState } from 'react'

const App = () => {

  const [data,setData]=useState([]);

  const getData=async ()=>{
    // const response =await fetch('https://jsonplaceholder.typicode.com/todos/1');  //by fetch

    // const data=await response.json()
    // console.log(data);

    
    // const response=await axios.get('https://jsonplaceholder.typicode.com/todos/1') //by axios
    // console.log(Response.data)
    //const {data}=await axios.get('https://jsonplaceholder.typicode.com/todos/1')  // destructuring

    //console.log(data);

    const response=await axios.get('https://picsum.photos/v2/list')

    setData(response.data)
    

    


    
  }

  return (
    <div>
      <button onClick={getData}>Get Api</button>
      <div>
        {data.map(function(elem){
          return <h3>{elem.author}</h3>
        })}
      </div>
    </div>
  )
}

export default App
