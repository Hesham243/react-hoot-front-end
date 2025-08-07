import { useState, createContext, useEffect } from 'react'
import { Routes, Route, useNavigate } from 'react-router-dom'
import NavBar from './components/NavBar/NavBar'
import Landing from './components/Landing/Landing'
import Dashboard from './components/Dashboard/Dashboard'
import SignupForm from './components/SignupForm/SignupForm'
import SigninForm from './components/SigninForm/SigninForm'
import authService from './services/authService'
import HootList from './components/HootList/HootList'
import HootDetails from './components/HootDetails/HootDetails'
import HootForm from './components/HootForm/HootForm'
import hootService from './services/hootService'
import { ssrImportKey } from 'vite/module-runner'


const App = () => {
  const [user, setUser] = useState(authService.getUser())
  const [hoots, setHoots] = useState([])
  const navigate = useNavigate()


  const handleAddHoot = async (hootFormData) => {
    const newHoot = await hootService.create(hootFormData)
    setHoots([newHoot, ...hoots])
    navigate('/hoots')
  }


  useEffect(() => {
    const fetchAllHoots = async () => {
      const hootsData = await hootService.index()
      setHoots(hootsData)
    }
    if (user) fetchAllHoots()
  }, [user])


  const handleSignout = () => {
    authService.signout()
    setUser(null)
  }


  return (
    <>
      <NavBar user={user} handleSignout={handleSignout}/>
      <Routes>
        { 
          user ? (
            <>
              <Route path="/" element={<Dashboard user={user}/>} />
              <Route path="/hoots" element={<HootList hoots={hoots}/>} />
              <Route path='/hoots/:hootId' element={<HootDetails/>} />
              <Route path="/hoots/new" element={<HootForm handleAddHoot={handleAddHoot} />} />
            </>
            
          ) : (
            <Route path="/" element={<Landing />} />
          )
        }

        <Route path='/signup' element={<SignupForm setUser={setUser}/>} />
        <Route path='/signin' element={<SigninForm setUser={setUser} />} />
      </Routes>
    </>
  )
}

export default App