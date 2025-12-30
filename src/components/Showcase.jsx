import React from 'react'

const Showcase = () => {
    return (
        <div className='w-full h-auto flex gap-3.5  justify-center items-center px-5' >

            <div className='w-[50%] bg-amber-400 ' >
                <img className='w-full h-full object-cover' src="src/assets/images/showcase-img.webp" alt="girl-img" />
            </div>

            <div className='w-[50%] text-white flex flex-col gap-3 ' >

                <div className='w-full bg-[#1F1F1F] p-9 rounded-xl flex flex-col gap-5'  >

                    <h3 className='text-2xl uppercase' >independent designers</h3>

                    <div className='flex justify-between items-baseline-last' >
                        <p className='w-[70%] text-sm text-[#c4b6b6]' >Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dicta facilis sunt maiores ipsam. Asperiores, ab. Impedit distinctio ullam eum animi neque excepturi odit alias fugit nobis, dolorem aliquam quod. Exercitationem fuga sequi, asperiores temporibus quisquam doloremque repellat dolorum minus ea.</p>

                        <h4><span><i class="ri-arrow-right-up-long-fill p-2.5 rounded-full border mr-4 text-md bg-[#4A4A4A]"></i></span>Learn More</h4>
                    </div>
                </div>


                <div className='w-full bg-[#1F1F1F] p-9 rounded-xl flex flex-col gap-5'  >

                    <h3 className='text-2xl uppercase' >Exclusive & uniquity</h3>

                    <div className='flex justify-between items-baseline-last' >
                        <p className='w-[70%] text-sm text-[#c4b6b6]' >Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dicta facilis sunt maiores ipsam. Asperiores, ab. Impedit distinctio ullam eum animi neque excepturi odit alias fugit nobis, dolorem aliquam quod. Exercitationem fuga sequi, asperiores temporibus quisquam doloremque repellat dolorum minus ea.</p>

                        <h4><span><i class="ri-arrow-right-up-long-fill p-2.5 rounded-full border mr-4 text-md bg-[#4A4A4A]"></i></span>Learn More</h4>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Showcase
