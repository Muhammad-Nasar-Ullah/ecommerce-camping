import Navbar from './Navbar/Navbar'
import Category from './components/category/Category'
import Collection from './pages/Collections/Collection'
import Explore from './pages/Explore/Explore'
import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'


function App() {

  const [filterQuery, setFilterQuery] = useState("");



  return (
    <main className='px-15'>
      <BrowserRouter>
        <Navbar filterQuery={filterQuery} setFilterQuery={setFilterQuery} />
        <Routes>
          <Route path="/" element={<Category filterQuery={filterQuery} />} />
          <Route path="/collections" element={<Collection />} />
          <Route path="/explore" element={<Explore />} />
        </Routes>
      </BrowserRouter>
    </main>
  )
}

export default App
