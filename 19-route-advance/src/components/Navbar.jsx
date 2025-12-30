import {Link} from 'react-router'

const Navbar = () => {
  return (
    <div className='bg-cyan-900 flex justify-between px-10 py-3  text-xl item-center'>
        <h2 className='text-3xl items-center text-center font-bold'>Saurabh</h2>
    <div className='flex text-lg gap-10 px-2' >
        
      <Link to='/'>Home</Link>
      <Link to='/about'>About</Link>
      <Link to='/contact'>Contact</Link>
      <Link to='/courses'>Courses</Link>
      <Link to='/product'>Product</Link>
      
    </div>
    </div>
  )
}

export default Navbar
