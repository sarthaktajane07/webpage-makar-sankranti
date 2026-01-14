import React from 'react';
import { FaHeart } from 'react-icons/fa';
import { useLanguage } from '../context/LanguageContext';

const Footer = () => {
    const { t } = useLanguage();

    return (
        <footer className="bg-black text-white py-10 relative overflow-hidden border-t border-white/5">
            {/* Warli Border Top */}
            <div className="absolute top-0 w-full h-4 w-full opacity-30"
                style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='10' viewBox='0 0 40 10' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 10 L10 0 L20 10 M20 10 L30 0 L40 10' fill='none' stroke='%23DAA520' stroke-width='2' /%3E%3C/svg%3E")`,
                    backgroundSize: '40px 10px',
                }}>
            </div>

            <div className="container mx-auto px-4 text-center pt-6">
                <p className="flex items-center justify-center gap-2 text-xl font-medium font-marathi text-gray-300">
                    {t.footer.madeWith} <FaHeart className="text-red-600 animate-pulse drop-shadow-[0_0_5px_rgba(220,38,38,0.8)]" /> {t.footer.in}
                </p>
                <p className="text-sm text-gray-500 mt-2 font-marathi">
                    © {new Date().getFullYear()} {t.footer.rights}
                </p>

                <div className="flex justify-center gap-6 mt-8 text-sm tracking-widest uppercase text-gray-500">
                    <span className="cursor-pointer hover:text-yellow-400 transition-colors duration-300 hover:tracking-widest">Instagram</span>
                    <span className="cursor-pointer hover:text-blue-400 transition-colors duration-300 hover:tracking-widest">Facebook</span>
                    <span className="cursor-pointer hover:text-green-400 transition-colors duration-300 hover:tracking-widest">WhatsApp</span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
