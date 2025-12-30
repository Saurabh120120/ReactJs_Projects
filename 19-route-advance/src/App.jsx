import Home from './pages/Home'
import About from './pages/About'
import Contact from './pages/Contact'
import Product from './pages/Product'
import NotFound from './pages/NotFound'
import Navbar from './components/navbar'
import Footer from './components/Footer'
import { Routes,Route } from 'react-router'
import Men from './pages/Men'
import Kids from './pages/Kids'
import Women from './pages/Women'
import Courses from './pages/Courses'
import CourseDetails from './pages/CourseDetails'
import Navbar2 from './pages/Navbar2'

const App = () => {
  return (
    <div className='h-screen bg-black text-white'>
     <Navbar/>
     <Navbar2/>
     <Footer/>
    

    <Routes>
      <Route path='/' element={<Home/>}/>
      <Route path='/about' element={<About/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path='/courses' element={<Courses/>}/>
      <Route path='/courses/:id' element={<CourseDetails/>}/>
      <Route path='/product' element={<Product/>}>
        <Route path='men' element={<Men/>} />
        <Route path='women' element={<Women/>}/>
        <Route path='kids' element={<Kids/>}/>
      </Route>

      <Route path='*' element={<NotFound/>}/>


    </Routes>

    
    </div>
  )
}

export default App
