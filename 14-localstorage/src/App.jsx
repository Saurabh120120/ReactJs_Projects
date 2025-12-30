import React from 'react'

const App = () => {

  localStorage.setItem('user','Saurabh')

  const user=localStorage.getItem('user')
  console.log(user);

  localStorage.removeItem
  localStorage.clear

  const usera=({
    user:'Saurabh',
    age:'25',
    city:'Pune'
  })

  localStorage.setItem('usera',JSON.stringify(usera)) //to store a object

  const user2=JSON.parse(localStorage.getItem('usera'))
  
  console.log(user2)
  

  return (
    <div>
      App
    </div>
  )
}

export default App
