import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const GreetingQuote = () => {
    const { t } = useLanguage();

    const parseBoldText = (text) => {
        const parts = text.split(/(\*\*.*?\*\*)/);
        return parts.map((part, index) =>
            part.startsWith('**') && part.endsWith('**') ? (
                <span key={index} className="font-bold text-yellow-400">{part.slice(2, -2)}</span>
            ) : (
                part
            )
        );
    };

    return (
        <section id="greeting-section" className="py-24 px-4 flex flex-col items-center justify-center relative overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/assets/greeting_bg.png"
                    alt="Festival Celebration"
                    className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-deepblue/90 via-deepblue/80 to-purple-900/80 mix-blend-multiply"></div>
            </div>

            {/* Floating Particles/Sparkles - Retained for extra magic */}
            {[...Array(20)].map((_, i) => (
                <motion.div
                    key={i}
                    className="absolute bg-yellow-200 rounded-full opacity-0 z-0"
                    style={{
                        width: Math.random() * 4 + 1,
                        height: Math.random() * 4 + 1,
                        top: `${Math.random() * 100}%`,
                        left: `${Math.random() * 100}%`,
                        boxShadow: "0 0 10px rgba(255,215,0,0.6)"
                    }}
                    animate={{
                        y: [0, -30, 0],
                        opacity: [0, 0.6, 0],
                    }}
                    transition={{
                        duration: Math.random() * 3 + 3,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                />
            ))}

            <motion.div
                className="relative z-10 bg-black/40 backdrop-blur-md text-white p-10 md:p-16 rounded-3xl shadow-[0_0_50px_rgba(0,0,0,0.5)] max-w-3xl text-center border border-white/10"
                initial={{ scale: 0.8, opacity: 0, rotateX: 20 }}
                whileInView={{ scale: 1, opacity: 1, rotateX: 0 }}
                viewport={{ once: true }}
                transition={{ type: "spring", bounce: 0.5, duration: 1.5 }}
            >
                <div className="absolute top-4 left-4 text-5xl text-yellow-500 opacity-50">❝</div>
                <div className="absolute bottom-4 right-4 text-5xl text-yellow-500 opacity-50">❞</div>

                <h2 className="text-4xl md:text-6xl font-bold font-marathi mb-8 text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 via-orange-400 to-pink-500 drop-shadow-sm leading-normal py-4">
                    "{t.greeting.quote_main}"
                </h2>

                <p className="text-xl md:text-2xl font-light text-gray-300 font-marathi leading-relaxed">
                    {parseBoldText(t.greeting.message)}
                </p>

                <div className="flex justify-center gap-6 mt-10">
                    <motion.div
                        className="w-12 h-12 rounded-full border border-yellow-500/50 flex items-center justify-center text-2xl"
                        whileHover={{ scale: 1.2, rotate: 10, backgroundColor: "rgba(255, 215, 0, 0.2)" }}
                    >
                        🪔
                    </motion.div>
                    <motion.div
                        className="w-12 h-12 rounded-full border border-pink-500/50 flex items-center justify-center text-2xl"
                        whileHover={{ scale: 1.2, rotate: -10, backgroundColor: "rgba(255, 105, 180, 0.2)" }}
                    >
                        🪁
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
};

export default GreetingQuote;
