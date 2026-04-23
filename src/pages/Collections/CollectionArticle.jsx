import React from 'react'


const CollectionArticle = (props) => {

    return (
        <article>
            <div className='flex flex-col gap-2 mb-10'>
                <h1 className='text-4xl font-semibold'>{props.title}</h1>
                <p>{props.description}</p>
            </div>
            <div className='flex flex-wrap justify-center items-center gap-5'>
                {props.data.slice(0, 4).map((item, index) => (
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
    )
}

export default CollectionArticle