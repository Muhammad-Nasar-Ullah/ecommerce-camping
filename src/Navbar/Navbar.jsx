import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import SearchBar from './SearchBar'

const Navbar = ({ filterQuery, setFilterQuery }) => {

    const location = useLocation()

    return (
        <nav className='flex justify-between items-center py-5'>
            <Link style={{ cursor: 'pointer' }} to="/">
                <div className='flex justify-center items-center gap-3'>
                    <div className='flex justify-center items-center'>
                        <p className='text-3xl font-semibold'>Terra</p>
                        <p className='text-3xl font-bold'>Quest</p>
                    </div>
                    <p className='text-md font-semibold text-gray-500'>Gear</p>
                </div>
            </Link>
            <div>
                <ul className='hidden sm:hidden md:hidden lg:flex justify-between items-center gap-10'>
                    <li className={`border-b-2 border-transparent hover:border-b-2 hover:border-black transition-all duration-300 ${location.pathname === '/' ? "font-semibold text-blue-500" : ""}`} style={{ cursor: 'pointer' }}>
                        <Link to="/">Shop</Link>
                    </li>
                    <li className={`border-b-2 border-transparent hover:border-b-2 hover:border-black transition-all duration-300 ${location.pathname === '/collections' ? "font-semibold text-blue-500" : ""}`} style={{ cursor: 'pointer' }}>
                        <Link to="/collections">Collections</Link>
                    </li>
                    <li className={`border-b-2 border-transparent hover:border-b-2 hover:border-black transition-all duration-300 ${location.pathname === '/explore' ? "font-semibold text-blue-500" : ""}`} style={{ cursor: 'pointer' }}>
                        <Link to="/explore">Explore</Link>
                    </li>
                </ul>
            </div>
            <div className='flex justify-center items-center gap-10'>

                <SearchBar filterQuery={filterQuery} setFilterQuery={setFilterQuery} />

                <div>
                    <p>cart</p>
                </div>
                <div>
                    <p>user</p>
                </div>
            </div>
        </nav>
    )
}

export default Navbar