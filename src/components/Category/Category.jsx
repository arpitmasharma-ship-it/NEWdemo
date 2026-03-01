import React from 'react'
import Heading from '../Heading/Heading'
import FruitandVeggies from '../../assets/fruits-and-veggies.png'
import seaandeggs from '../../assets/dairy-and-eggs.png'
import meat from '../../assets/meat-and-seafood.png'
import Button from '../Button/Button'
 // yeha mean link ko impoert nai kervaya tha yaar 


function Category() {
    // ye hamne islye banaya hai  ki jis se ki hamne niche jo container banaya hai unme se elements ko card ki form me extract kerke use ker sakha okey 
    const renderCards = category.map(card => {
        return (

            <div className='flex-1  ' key={card.id}>
                {/* yeha flex-1 isslye kiya because tino image ka size different aa raha tha to image to equal size ka kerna ke liya hamena flex-1 kiya hai okey  */}


                {/* Image Content  */}
                <div className=' w-full min-h-[30vh] transform hover:scale-110 transition-all' >
                    <img src={card.image} />
                </div>
                {/* Card Content  */}
                <div className='bg-zinc-100  pt-17 p-8 rounded-b-4xl'>
                    {/* p-8 is necessary here check how  ///     */}
                    <h3 className='text-zinc-800 text-3xl  font-bold '>
                        {card.title}
                    </h3>
                    <p className='text-zinc-600 mt-3 mb-9'>
                        {card.description}
                    </p>

                    {/* <Button content="See All" /> */}
                    {/* Yeha ham buttion ki jagha ab link tag ka use kerange  to enable multipage  */}

                    {/* ONE MORE ISSUE IF U USE ANCHOR TAG TO JAB WHN WE WILL CLICK SEE ALL IT WILL OPEN A NEW PAGE AND WE DONT WNAT KI NEW APGE OPEN HO USKE LIYA WE NEED TO DO THIS KI WE WILL USE LINK TAG OKEY */}
                    {/* here to={card.path is very important okey } */}
                  <Button content="See All"  />
                </div>





            </div>

        )

    })
    return (

        <section>

            <div className='py-20 max-w-[1400px] mx-auto px-10 '>
                {/* yeha hamne ye "" max-w-[1400px] mx-auto px-10" use kiya because hama hmaeri website ka alingment same rekhana hai okey  */}
                <Heading highlight="Shop" heading="By Category" />


                {/* Category Cards  */}
                <div className='md:flex  py-10   gap-10   mt-15 '>
                    {renderCards}
                </div>
            </div>


        </section>




    )
}

export default Category

// yeha hamena array of object banaya hai category ke name se okey 
const category = [
    {
        id: 1,
        title: 'Fruits & Veggies',
        description: 'Fresh, organic produce sourced daily from local farms. Explore a wide range of seasonal fruits and crisp vegetables.',
        image: FruitandVeggies ,
        path:'/Fruits' ,

    },

    {
        id: 2,
        title: 'Dairy & Eggs',
        description: 'Wholesome dairy products and free-range eggs. From creamy milk and yogurt to artisanal cheeses.',
        image: seaandeggs ,
        path:'/dairy' ,

    },


    {
        id: 3,
        title: 'Meat & SeaFood',
        description: 'High-quality, responsibly sourced meat and seafood. Choose from fresh cuts, marinated options, and more.',
        image: meat ,
        path:'/seafood',

    }
]
