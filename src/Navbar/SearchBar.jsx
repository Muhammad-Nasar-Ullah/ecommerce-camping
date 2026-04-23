import React from 'react'
import search from '../assets/search.png'


const SearchBar = ({ filterQuery, setFilterQuery }) => {

    const inputHandler = (e) => {
        setFilterQuery(e.target.value)

    }

    return (
        <>
            <div className='flex justify-center items-center'>
                <input onChange={inputHandler} className='flex h-12 w-[400px] border border-gray-300 rounded-full pl-6 pr-6 focus:outline-none focus:border-black' type="text" placeholder='Search products... ' />
                <button className='flex justify-center items-center'>
                    <img className='size-15' src={search} alt="search" />
                </button>
            </div>
        </>
    )
}

export default SearchBar