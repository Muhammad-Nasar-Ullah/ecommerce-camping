import React from 'react'
import { CardBackpackData } from '../../components/Carddata/CardBackpackData'
import { CardTentData } from '../../components/Carddata/CardTentdata'
import { CardKnivesData } from '../../components/Carddata/CardKnivesData'
import { CardClothesData } from '../../components/Carddata/CardClothesData'
import CollectionArticle from './CollectionArticle'

const Collection = () => {
    return (
        <>

            <section className='my-10'>
                <CollectionArticle
                    title="Backpacks"
                    description="Discover our collection of high-quality backpacks, perfect for all your adventures."
                    data={CardBackpackData}
                />

                <CollectionArticle
                    title="Tents"
                    description="Discover our collection of high-quality tents, perfect for all your adventures."
                    data={CardTentData}
                />

                <CollectionArticle
                    title="Knives"
                    description="Discover our collection of high-quality knives, perfect for all your adventures."
                    data={CardKnivesData}
                />

                <CollectionArticle
                    title="Clothes"
                    description="Discover our collection of high-quality clothes, perfect for all your adventures."
                    data={CardClothesData}
                />
            </section>
        </>
    )
}

export default Collection