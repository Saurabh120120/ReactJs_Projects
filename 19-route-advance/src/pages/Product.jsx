import {Link,Outlet} from 'react-router'

const Product = () => {
  return (
    <div>
      <div className='flex justify-center  font-bold py-5 gap-5 text-xl'>
        <Link  to='/product/men'>Men</Link>
        <Link  to='/product/women'>Women</Link>
        <Link  to='/product/kids'>Kids</Link>
      </div>
      <Outlet/>
    
    </div>
    
  )
}

export default Product
