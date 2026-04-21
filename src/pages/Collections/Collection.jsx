import React from 'react'
import { CardBackpackData } from '../../components/Carddata/CardBackpackData'
import { CardTentData } from '../../components/Carddata/CardTentdata'
import { CardKnivesData } from '../../components/Carddata/CardKnivesData'
import { CardClothesData } from '../../components/Carddata/CardClothesData'

const Collection = () => {
    return (
        <>

            <section className='my-10'>
                <article>
                    <div className='flex flex-col gap-2 mb-10'>
                        <h1 className='text-4xl font-semibold'>Backpacks</h1>
                        <p>Discover our collection of high-quality backpacks, perfect for all your adventures.</p>
                    </div>
                    <div className='flex flex-wrap justify-center items-center gap-5'>
                        {CardBackpackData.slice(0, 4).map((item, index) => (
                            <div key={index} className='py-5 flex flex-col gap-5'>
                                <div>
                                    <img className='rounded-3xl w-[300px] h-[300px]' src={item.image} alt="" />
                                </div>

                                <div className='flex flex-col gap-2'>
                                    <div>
                                        <p className='font-semibold text-xl'>{item.name}</p>
                                        <p className='text-sm'>{item.description}</p>
                                        <p className={`text-sm ${item.color === "Black" ? "text-black" : item.color === "Blue" ? "text-blue-500" : item.color === "Green" ? "text-green-500" : item.color === "Red" ? "text-red-500" : "text-gray-500"}`}>
                                            {item.color}
                                        </p>
                                    </div>
                                    <p className='font-semibold'>{item.price + ".00"}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </article>

                <article>
                    <div className='flex flex-col gap-2 mb-10'>
                        <h1 className='text-4xl font-semibold'>Tents</h1>
                        <p>Discover our collection of high-quality tents, perfect for all your adventures.</p>
                    </div>
                    <div className='flex flex-wrap justify-center items-center gap-5'>
                        {CardTentData.slice(0, 4).map((item, index) => (
                            <div key={index} className='py-5 flex flex-col gap-5'>
                                <div>
                                    <img className='rounded-3xl w-[300px] h-[300px]' src={item.image} alt="" />
                                </div>

                                <div className='flex flex-col gap-2'>
                                    <div>
                                        <p className='font-semibold text-xl'>{item.name}</p>
                                        <p className='text-sm'>{item.description}</p>
                                        <p className={`text-sm ${item.color === "Black" ? "text-black" : item.color === "Blue" ? "text-blue-500" : item.color === "Green" ? "text-green-500" : item.color === "Red" ? "text-red-500" : "text-gray-500"}`}>
                                            {item.color}
                                        </p>
                                    </div>
                                    <p className='font-semibold'>{item.price + ".00"}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </article>

                <article>
                    <div className='flex flex-col gap-2 mb-10'>
                        <h1 className='text-4xl font-semibold'>Knives</h1>
                        <p>Discover our collection of high-quality knives, perfect for all your adventures.</p>
                    </div>
                    <div className='flex flex-wrap justify-center items-center gap-5'>
                        {CardKnivesData.slice(0, 4).map((item, index) => (
                            <div key={index} className='py-5 flex flex-col gap-5'>
                                <div>
                                    <img className='rounded-3xl w-[300px] h-[300px]' src={item.image} alt="" />
                                </div>

                                <div className='flex flex-col gap-2'>
                                    <div>
                                        <p className='font-semibold text-xl'>{item.name}</p>
                                        <p className='text-sm'>{item.description}</p>
                                        <p className={`text-sm ${item.color === "Black" ? "text-black" : item.color === "Blue" ? "text-blue-500" : item.color === "Green" ? "text-green-500" : item.color === "Red" ? "text-red-500" : "text-gray-500"}`}>
                                            {item.color}
                                        </p>
                                    </div>
                                    <p className='font-semibold'>{item.price + ".00"}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </article>

                <article>
                    <div className='flex flex-col gap-2 mb-10'>
                        <h1 className='text-4xl font-semibold'>Clothes</h1>
                        <p>Discover our collection of high-quality clothes, perfect for all your adventures.</p>
                    </div>
                    <div className='flex flex-wrap justify-center items-center gap-5'>
                        {CardClothesData.slice(0, 4).map((item, index) => (
                            <div key={index} className='py-5 flex flex-col gap-5'>
                                <div>
                                    <img className='rounded-3xl w-[300px] h-[300px]' src={item.image} alt="" />
                                </div>

                                <div className='flex flex-col gap-2'>
                                    <div>
                                        <p className='font-semibold text-xl'>{item.name}</p>
                                        <p className='text-sm'>{item.description}</p>
                                        <p className={`text-sm ${item.color === "Black" ? "text-black" : item.color === "Blue" ? "text-blue-500" : item.color === "Green" ? "text-green-500" : item.color === "Red" ? "text-red-500" : "text-gray-500"}`}>
                                            {item.color}
                                        </p>
                                    </div>
                                    <p className='font-semibold'>{item.price + ".00"}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </article>
            </section>
        </>
    )
}

export default Collection