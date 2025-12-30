import React from 'react'

const Hero = () => {
    return (
        <section
            className="h-[85vh] w-full px-5">

            <div className="w-full h-full bg-[url('assets/images/hero-img.webp')] bg-cover bg-top rounded-xl flex justify-between items-end px-10 py-20">

                <div className="text-white h-full flex flex-col justify-end">

                    <h1 className='text-9xl font-extralight'> Design <br /> <span className='px-30 mt-2 inline-block' >& Freedom</span></h1>

                    <p className='px-30 pt-7 w-2xl text-[#b5a9a9]' >Explore Independent Styles by Embracing Uniqueness
                        with Our Exclusive Designer Apparel</p>
                </div>

                <div className="text-white">
                    <h2 className='text-xl font-light px-20' ><i class="ri-arrow-down-long-line text-2xl px-2 py-2 border-1 rounded-[50%] mr-3 bg-[#4A4A4A]"></i>Learn More</h2>
                </div>

            </div>

        </section>
    )
}

export default Hero
