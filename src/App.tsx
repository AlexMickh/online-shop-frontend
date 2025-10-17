import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import { RegisterPage } from './pages/register/RegisterPage'
import { LoginPage } from './pages/login/LoginPage'
import { IndexPage } from './pages/index/IndexPage'
import PayPage from './pages/pay/PayPage'
import ProfilePage from './pages/profile/ProfilePage'

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path='/' element={<IndexPage />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path='/login' element={<LoginPage />} />
      <Route path='/pay' element={<PayPage />} />
      <Route path='/profile' element={<ProfilePage />} />
    </Routes>
  </BrowserRouter>
  )
}

export default App
