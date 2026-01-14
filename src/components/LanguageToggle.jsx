import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { motion } from 'framer-motion';

const LanguageToggle = () => {
    const { language, toggleLanguage } = useLanguage();

    return (
        <motion.button
            className="fixed top-6 right-6 z-50 bg-white/10 backdrop-blur-md border border-white/20 text-white px-4 py-2 rounded-full font-bold shadow-lg hover:bg-white/20 transition-all flex items-center gap-2"
            onClick={toggleLanguage}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
        >
            <span className={language === 'mr' ? 'text-yellow-400' : 'text-gray-400'}>मराठी</span>
            <div className="w-8 h-4 bg-white/20 rounded-full relative mx-1">
                <motion.div
                    className="w-4 h-4 bg-orange-500 rounded-full absolute top-0"
                    animate={{ left: language === 'mr' ? '0%' : '50%' }}
                />
            </div>
            <span className={language === 'en' ? 'text-yellow-400' : 'text-gray-400'}>EN</span>
        </motion.button>
    );
};

export default LanguageToggle;
