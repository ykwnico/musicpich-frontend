import { Admin } from './pages/admin'
import { Home } from './pages/home'
import { BrowserRouter, Routes, Route } from 'react-router-dom'


function App() {


  return (
    <>
      <BrowserRouter>
        <Routes>

          <Route path='/' element={<Home />} />
          <Route path='/admin' element={<Admin />} />

        </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
