import React from 'react';
import { useGlobal } from '../context/GlobalContext';

const Nav: React.FC = () => {
    const { pages, scrollTo, selectNav, setSelectNav } = useGlobal()
    return (
        <nav className="sticky py-[8px] top-0 bg-gradient-to-r from-black to-green-500 z-10 shadow-md">
            <div className='md:max-w-[1500px] md:mx-auto md:py-[10px] md:px-[20px] md:relative'>
                <ul className='flex justify-center gap-[25px] list-none'>
                    {pages.map((page, index) => (
                        <li key={page.id}>
                            <a 
                                onClick={() => {
                                    setSelectNav(index)
                                    scrollTo(page.id)
                                }}
                                className={`text-white px-[18px] py-[12px] rounded-[6px] transition-all duration-300 text-[18px] relative cursor-pointer hover:bg-white/20 hover:translate-y-[-2px] ${selectNav === index ? 'font-bold bg-white/15 after:absolute after:bottom-[-19px] after:left-1/2 after:-translate-x-1/2 after:w-[16px] after:h-[16px] after:rounded-full after:bg-green-500/90 after:border-[3px] after:border-solid after:border-white after:transition after:duration-300' : ''} `}
                            >{page.label}</a></li>
                    ))}
                </ul>
            </div>
        </nav>
    )
}

export default Nav