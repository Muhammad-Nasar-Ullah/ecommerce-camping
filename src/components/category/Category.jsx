import React from 'react'
import Cards from './Cards'
import { useState } from "react";

const Category = ({ filterQuery }) => {


    const [openCategory, setOpenCategory] = useState(false);
    const [openColor, setOpenColor] = useState(false);
    const [openPrice, setOpenPrice] = useState(false);
    const [category, setCategory] = useState("All Categories");
    const [color, setColor] = useState("All Colors");
    const [price, setPrice] = useState("All Prices");
    const [lowprice, setLowprice] = useState(0);
    const [highprice, setHighprice] = useState(1000);

    const categoryHandler = (selectedCategory) => {
        setCategory(selectedCategory);
        setOpenCategory(false);
    }

    const colorHandler = (selectedColor) => {
        setColor(selectedColor);
        setOpenColor(false);
    }

    const priceHandler = (low, high) => {
        setLowprice(low);
        setHighprice(high);
        if (low === 0 && high === 1000) {
            setPrice("All Prices");
        } else {
            setPrice("$" + low + " - " + "$" + high);
        }
        setOpenPrice(false);
    }

    return (
        <section className='flex flex-col gap-10 py-10'>
            <div className='flex flex-col gap-5'>
                <h1 className='text-5xl font-semibold'>Get Inspired</h1>
                <p>
                    Lorem ipsum dolor sit amet consectetur, adipisicing elit. Et alias pariatur aliquid voluptatem unde porro cumque <br /> repellendus a possimus,
                    itaque delectus, odit ipsum sit, ut cupiditate placeat facere tempora. Harum.</p>
            </div>

            <article className='flex justify-between items-center'>
                <div className='flex flex-wrap justify-start items-center gap-5'>

                    {/* Category Dropdown */}
                    <div className='flex justify-center items-center bg-gray-100 border-2 border-gray-200 py-2 px-4 rounded-full gap-1'>
                        <div className='p-4'>
                            <p className='text-xs font-semibold text-gray-700'>Category</p>
                            <p className='text-lg font-semibold'>{category}</p>
                        </div>
                        <div className="relative inline-block text-left">
                            <button onClick={() => setOpenCategory(!openCategory)} className="py-3 px-4 bg-white hover:shadow-lg rounded-full transition">
                                &#9660;
                            </button>

                            {openCategory && (
                                <div className="absolute mt-2 w-56 bg-white shadow-lg z-50">

                                    <button onClick={() => categoryHandler("All Categories")} className="w-full text-left px-4 py-2 hover:bg-gray-100">
                                        All Categories
                                    </button>

                                    <button onClick={() => categoryHandler("Backpacks")} className="w-full text-left px-4 py-2 hover:bg-gray-100">
                                        Backpacks
                                    </button>

                                    <button onClick={() => categoryHandler("Clothes")} className="w-full text-left px-4 py-2 hover:bg-gray-100">
                                        Clothes
                                    </button>

                                    <button onClick={() => categoryHandler("Knives")} className="w-full text-left px-4 py-2 hover:bg-gray-100">
                                        Knives
                                    </button>

                                    <button onClick={() => categoryHandler("Tents")} className="w-full text-left px-4 py-2 hover:bg-gray-100">
                                        Tents
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Color Dropdown */}
                    <div className='flex justify-center items-center bg-gray-100 border-2 border-gray-200 py-2 px-4 rounded-full gap-2'>
                        <div className='p-4'>
                            <p className='text-xs font-semibold text-gray-700'>Color</p>
                            <p className='text-lg font-semibold'>{color}</p>
                        </div>
                        <div className="relative inline-block text-left">
                            <button onClick={() => setOpenColor(!openColor)} className="py-3 px-4 bg-white hover:shadow-lg rounded-full transition">
                                &#9660;
                            </button>

                            {openColor && (
                                <div className="absolute mt-2 w-56 bg-white shadow-lg z-50">

                                    <button onClick={() => colorHandler("All Colors")} className="w-full text-left px-4 py-2 hover:bg-gray-100">
                                        All Colors
                                    </button>

                                    <button onClick={() => colorHandler("Black")} className="w-full text-left px-4 py-2 hover:bg-gray-100">
                                        Black
                                    </button>

                                    <button onClick={() => colorHandler("Blue")} className="w-full text-left px-4 py-2 hover:bg-gray-100">
                                        Blue
                                    </button>

                                    <button onClick={() => colorHandler("Green")} className="w-full text-left px-4 py-2 hover:bg-gray-100">
                                        Green
                                    </button>

                                    <button onClick={() => colorHandler("Red")} className="w-full text-left px-4 py-2 hover:bg-gray-100">
                                        Red
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* Price Dropdown */}
                    <div className='flex justify-center items-center bg-gray-100 border-2 border-gray-200 py-2 px-4 rounded-full gap-2'>
                        <div className='p-4'>
                            <p className='text-xs font-semibold text-gray-700'>Price</p>
                            <p className='text-lg font-semibold'>{price}</p>
                        </div>
                        <div className="relative inline-block text-left">
                            <button onClick={() => setOpenPrice(!openPrice)} className="py-3 px-4 bg-white hover:shadow-lg rounded-full transition">
                                &#9660;
                            </button>

                            {openPrice && (
                                <div className="absolute mt-2 w-56 bg-white shadow-lg z-50">

                                    <button onClick={() => priceHandler(0, 1000)} className="w-full text-left px-4 py-2 hover:bg-gray-100">
                                        All Prices
                                    </button>

                                    <button onClick={() => priceHandler(0, 100)} className="w-full text-left px-4 py-2 hover:bg-gray-100">
                                        $0 - $100
                                    </button>

                                    <button onClick={() => priceHandler(100, 200)} className="w-full text-left px-4 py-2 hover:bg-gray-100">
                                        $100 - $200
                                    </button>

                                    <button onClick={() => priceHandler(200, 300)} className="w-full text-left px-4 py-2 hover:bg-gray-100">
                                        $200 - $300
                                    </button>

                                    <button onClick={() => priceHandler(300, 400)} className="w-full text-left px-4 py-2 hover:bg-gray-100">
                                        $300 - $400
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </article>

            <article className='flex justify-center items-center' >
                <Cards category={category} color={color} lowprice={lowprice} highprice={highprice} filterQuery={filterQuery} />
            </article>
        </section>
    )
}

export default Category