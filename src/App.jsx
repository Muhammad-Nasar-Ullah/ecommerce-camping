import Navbar from './components/Navbar'
import Category from './components/category/Category'
import Collection from './pages/Collections/Collection'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {

  return (
    <BrowserRouter>
      <main className='px-15'>
        <Navbar />
        <Routes>
          <Route path="/" element={<Category />} />
          <Route path="/collections" element={<Collection />} />
        </Routes>
      </main>
    </BrowserRouter>
  )
}

export default App
