import React from 'react'

const profiles = (props) => {
  return (
    <div className='first'>
    <img src={props.img}/>
    <h1>{props.name}{props.no}</h1>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit.</p>
        <button>View Profile</button>
      
    </div>
  )
}

export default profiles
