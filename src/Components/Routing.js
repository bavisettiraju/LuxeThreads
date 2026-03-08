import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './Home'
import About from './About'
import Products from './Products'
import Contact from './Contact'
import AdminLogin from './Admin/AdminLogin'
import Dashboard from './Admin/Dashboard'
import NoPage from './NoPage'
import Addproduct from './Admin/Addproduct'
import ViewProducts from './Admin/ViewProducts'
import Welcome from './Admin/Welcome'
import ProductDetails from './ProductDetails'

const Routing = () => {
  return (
    <Routes>
        <Route path='/' Component={Home} />
        <Route path='/about' Component={About} />
        <Route path='/products' Component={Products} />
        <Route path='/productDetails/:id' Component={ProductDetails} />
        <Route path='/contact' Component={Contact} />
        <Route path='/Admin' Component={AdminLogin} />
        <Route path='/dashboard' Component={Dashboard}>
        <Route path='' Component={Welcome}/>
        <Route path='addproduct' Component={Addproduct}/>
        <Route path='ViewProducts' Component={ViewProducts}/>
        </Route>
        <Route path='*' Component={NoPage} />
    </Routes>
  )
}

export default Routing