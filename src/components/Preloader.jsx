import React from 'react';
import { motion } from 'framer-motion';
import { FaSun } from 'react-icons/fa';
import { GiKite } from 'react-icons/gi';

const Preloader = () => {
    return (
        <motion.div
            className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#05020a] text-white"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
        >
            {/* Background Glow */}
            <div className="absolute inset-0 overflow-hidden">
                <motion.div
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-orange-600/20 rounded-full blur-[100px]"
                    animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                    transition={{ duration: 3, repeat: Infinity }}
                />
            </div>

            <div className="relative z-10 flex flex-col items-center">
                {/* Animated Icons Container */}
                <div className="relative w-32 h-32 mb-8">
                    {/* Sun */}
                    <motion.div
                        className="absolute inset-0 flex items-center justify-center text-yellow-500"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                    >
                        <FaSun size={80} className="drop-shadow-[0_0_20px_rgba(255,215,0,0.6)]" />
                    </motion.div>

                    {/* Kite flying across */}
                    <motion.div
                        className="absolute top-1/2 left-1/2 text-pink-500"
                        initial={{ x: -100, y: 100, scale: 0.5, rotate: -45 }}
                        animate={{
                            x: [-60, 60, -60],
                            y: [40, -40, 40],
                            rotate: [-10, 10, -10],
                            scale: [0.8, 1.2, 0.8]
                        }}
                        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    >
                        <GiKite size={50} className="drop-shadow-[0_0_15px_rgba(255,20,147,0.8)] filter hue-rotate-15" />
                    </motion.div>
                </div>

                {/* Loading Text */}
                <motion.h2
                    className="text-3xl md:text-5xl font-marathi font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 tracking-wide mb-4"
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                >
                    मकर संक्रांत २०२६
                </motion.h2>

                <p className="text-gray-400 font-ls text-sm uppercase tracking-[0.5em] animate-pulse">
                    Loading Celebration...
                </p>
            </div>
        </motion.div>
    );
};

export default Preloader;
