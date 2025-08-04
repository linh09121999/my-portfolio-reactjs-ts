import React from 'react';
import { useGlobal } from '../context/GlobalContext';

const Footer: React.FC = () => {
    const {yearFull, footerText, userInfo} = useGlobal();

    return (
        <footer className='text-center text-white py-10 text-[18px] border-top-[1px] border-top-solid border-top-gradient-to-r from-black to-green-500 backdrop-blur-[4px] '>
            <p>&copy; {yearFull}{" "} <strong className='font-bold text-yellow-100 '>{userInfo.username.toUpperCase()}</strong>. {footerText}</p>
        </footer>
    )
}

export default Footer;