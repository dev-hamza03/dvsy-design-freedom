import React from 'react'

const About = () => {
    return (
        <div className='w-full h-auto flex gap-3.5  justify-center items-center px-5' >
            <div className='w-[50%] bg-[#1F1F1F] h-full text-white p-10 flex flex-col gap-15 rounded-xl ' >
                <h2>ABOUT</h2>

                <div className='flex flex-col gap-7 ' >

                    <h2 className='uppercase text-5xl' >Where fashion meets Freedom</h2>

                    <p className='columns-2 gap-5 text-[#c4b6b6] ' >Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dicta facilis sunt maiores ipsam. Asperiores, ab. Impedit distinctio ullam eum animi neque excepturi odit alias fugit nobis, dolorem aliquam quod. Exercitationem fuga sequi, asperiores temporibus quisquam doloremque repellat dolorum minus ea.

                        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Dicta facilis sunt maiores ipsam. Asperiores, ab. Impedit distinctio ullam eum animi neque excepturi odit alias fugit nobis, dolorem aliquam quod. Exercitationem fuga sequi, asperiores temporibus quisquam doloremque repellat dolorum minus ea.</p>
                </div>
            </div>

            <div className='w-[50%] bg-amber-400 h-full' >
                <img className='w-full h-full object-cover' src="src/assets/images/about-img.webp" alt="girl-img" />
            </div>
        </div>
    )
}

export default About
