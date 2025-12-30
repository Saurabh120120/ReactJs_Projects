import Profiles from "./components/profiles"

const App = () => {
  return (
    <div className='parent'>
      <Profiles name="Virat Kohli" no={-18} img="https://wallpapercave.com/wp/wp7489540.jpg"/>
      <Profiles name="Rohit Sharma" no={-45} img="https://th.bing.com/th/id/OIP.tJ26AaU_nccWfT7CF3JgqQHaJ3?w=202&h=269&c=7&r=0&o=7&cb=ucfimg2&dpr=1.5&pid=1.7&rm=3&ucfimg=1"/>
      <Profiles name="Abhishek Sharma" no={-25} img="https://e0.365dm.com/25/02/2048x1152/skysports-abhishek-sharma-cricket_6817825.jpg?20250202212032"/>
    </div>
  )
}

export default App
