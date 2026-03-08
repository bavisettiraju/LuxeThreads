import 'bootstrap/dist/css/bootstrap.min.css'
import 'bootstrap/dist/js/bootstrap.bundle.min.js'
import './App.css';
import Header from './Components/Header';
import Footer  from './Components/Footer';
import Routing from './Components/Routing';
import Users from './Components/Users';
import Addproductn from './Components/Admin/Addproduct';
import ViewProducts from './Components/Admin/ViewProducts';
import AdminLogin from './Components/Admin/AdminLogin';
import NoPage from './Components/NoPage';


function App() {
  return (
    <>
    <Header />
      <Routing />
      <Footer />
    
 

   
      

     </>
  );
}

export default App;
