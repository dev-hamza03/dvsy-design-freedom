import React from 'react'

const Nav = () => {
    return (
        <nav className='flex justify-between px-5 py-5' >
            <div className="left">
                <h2 className='text-[#f0e8e8] text-2xl' >ALVY</h2>
            </div>

            <div className="
                    flex gap-4 text-lg uppercase text-white
                   [&>h2]:px-2
                   [&>h2]:py-2
                   [&>h2]:text-[#e1d8d8]
                   [&>h2]:font-light
                   [&>h2]:rounded-lg
                 [&>h2]:bg-[#2b2929]
                 [&>h2:last-child]:bg-[#ED725A]
                   [&>h2:last-child]:text-black">
                <h2>Designers</h2>
                <h2>Collabs</h2>
                <h2>Events</h2>
                <h2>Blog</h2>
                <h2>Card</h2>
                <h2 >Get in touch</h2>
            </div>

        </nav>
    )
}

export default Nav
