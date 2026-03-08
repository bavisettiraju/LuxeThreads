import React from 'react'
import { Link, Outlet } from 'react-router-dom'

const Dashboard = () => {
  return (
   <section className='contaainer-fluid'>
    <div className='row'>
      <aside className='col-lg-3'>
        <h2>Admin Dashboard</h2>
        <Link to={`/dashboard/addproduct`}>
        <button>Add product</button></Link>
        <Link to={`/dashboard/viewproducts`}>
        <button>View product</button>
        </Link>
   
        
        <button>Add Review</button>
        <button>Add Reviews</button>
      </aside>
      <div className='col-lg-9'>
        <Outlet/>
      </div>

    </div>
   </section>
  )
}

export default Dashboard