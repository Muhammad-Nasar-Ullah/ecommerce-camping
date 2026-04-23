import React from 'react'
import { CardBackpackData } from '../Carddata/CardBackpackData'
import { CardTentData } from '../Carddata/CardTentdata'
import { CardKnivesData } from '../Carddata/CardKnivesData'
import { CardClothesData } from '../Carddata/CardClothesData'


const categoryMap = {
    "All Categories": [...CardBackpackData, ...CardTentData, ...CardKnivesData, ...CardClothesData],
    "Backpacks": CardBackpackData,
    "Tents": CardTentData,
    "Knives": CardKnivesData,
    "Clothes": CardClothesData
};

const Cards = (props) => {

    const category = props.category;
    const color = props.color;
    const lowprice = props.lowprice;
    const highprice = props.highprice;



    return (
        <div className='flex flex-wrap justify-center items-center gap-5'>

            {categoryMap[category].filter((item) => {
                const colorMatch = color === "All Colors" || item.color === color;
                const numericPrice = parseFloat(item.price.replace('$', ''));
                const priceMatch = numericPrice >= lowprice && numericPrice <= highprice;
                const filterQuery = props.filterQuery || "";
                const querryChange = item.name.toLowerCase().includes(filterQuery.toLowerCase()) ||
                    item.description.toLowerCase().includes(filterQuery.toLowerCase()) ||
                    item.color.toLowerCase().includes(filterQuery.toLowerCase());


                return colorMatch && priceMatch && querryChange;

            }).map((item, index) => (
                <div key={index} className='py-5 flex flex-col gap-5'>
                    <div>
                        <img className='rounded-3xl w-[350px] h-[350px]' src={item.image} alt="" />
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
    )
}

export default Cards