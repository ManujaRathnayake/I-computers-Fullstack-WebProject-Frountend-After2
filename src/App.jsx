import './App.css'
import { Routes, Route } from 'react-router-dom'
import Homepage from '../pages/homepage.jsx'
import Productpage from '../pages/productpage.jsx'
import AdminPage from '../pages/adminPage.jsx'
import Test from '../pages/test.jsx'
import LoginPage from '../pages/loginpage.jsx'
import { Toaster } from 'react-hot-toast' 

function App() {
  return (
    <>
      <div className="w-full h-screen bg-primary ">
        <Toaster position="top-center" /> 
        
        <Routes>
          <Route path="/" element={<Homepage />} />
          <Route path="/products" element={<Productpage />} />
          <Route path="/admin/*" element={<AdminPage />} />
          <Route path="/test" element={<Test />} />
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </div>
    </>
  )
}

export default App
