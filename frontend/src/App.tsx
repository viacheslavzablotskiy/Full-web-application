import './App.css'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './features/headersOfSite/Navbar'
import LoginPage from './features/auth/LoginPage'
import SignUpPage from './features/auth/SignUpPage'
import PostList from './features/posts/PostList'
function App() {
  return <Router>
    <div className='myApp'>
      <Navbar/>
      <Routes>
        <Route path='/' element={<Navigate to={'auth/login'} replace/>}></Route>
        <Route path='/auth/login' element={<LoginPage/>}></Route>
        <Route path='/auth/signup' element={<SignUpPage/>}></Route>
        <Route path='/posts' element={<PostList/>}></Route>
      </Routes>
    </div>

  </Router>
}

export default App
