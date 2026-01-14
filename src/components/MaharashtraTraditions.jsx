import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { FaHandHoldingHeart, FaUsers } from 'react-icons/fa';
import { GiKite } from 'react-icons/gi';
import { useLanguage } from '../context/LanguageContext';

const TraditionCard = ({ icon, title, description, delay }) => {
    return (
        <motion.div
            className="bg-[#1a1125] p-6 rounded-xl border border-white/5 flex items-start space-x-4 hover:shadow-[0_0_20px_rgba(255,153,51,0.15)] hover:border-kesari/50 transition-all duration-300"
            initial={{ x: -50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: delay, duration: 0.5 }}
        >
            <div className="text-4xl text-kesari p-4 bg-orange-900/20 rounded-full shadow-inner border border-orange-500/20">
                {icon}
            </div>
            <div>
                <h3 className="text-xl font-bold font-marathi mb-2 text-yellow-100">{title}</h3>
                <p className="text-gray-400 font-marathi leading-relaxed">{description}</p>
            </div>
        </motion.div>
    );
};

const MaharashtraTraditions = () => {
    const { t } = useLanguage();

    const list = useMemo(() => [
        {
            title: t.traditions.items[0].title,
            desc: t.traditions.items[0].description,
            icon: <FaHandHoldingHeart />
        },
        {
            title: t.traditions.items[1].title,
            desc: t.traditions.items[1].description,
            icon: <FaUsers />
        },
        {
            title: t.traditions.items[2].title,
            desc: t.traditions.items[2].description,
            icon: <GiKite />
        }
    ], [t]);

    return (
        <section className="py-20 px-4 md:px-20 bg-gradient-to-b from-midnight to-[#150a20]">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-white font-marathi mb-4">{t.traditions.title}</h2>
                    <div className="w-20 h-1 bg-kesari mx-auto rounded-full shadow-[0_0_10px_#FF9933]"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                    <div className="space-y-6">
                        {list.map((item, index) => (
                            <TraditionCard
                                key={index}
                                title={item.title}
                                description={item.desc}
                                icon={item.icon}
                                delay={index * 0.2}
                            />
                        ))}
                    </div>

                    <div className="flex items-center justify-center relative">
                        {/* Abstract Visual Representation - Glowing Mandala Type Effect */}
                        <div className="relative w-full h-80 bg-gradient-to-tr from-purple-900/40 to-orange-900/40 rounded-full overflow-hidden shadow-[0_0_50px_rgba(255,100,200,0.1)] flex items-center justify-center border border-white/5">
                            <motion.div
                                className="absolute text-9xl text-pink-500/20 mix-blend-plus-lighter"
                                animate={{ rotate: 360 }}
                                transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                            >
                                ✿
                            </motion.div>
                            <motion.div
                                className="absolute w-60 h-60 border-2 border-dashed border-yellow-500/30 rounded-full"
                                animate={{ rotate: -360 }}
                                transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                            />
                            <motion.div
                                className="absolute w-40 h-40 border border-dotted border-white/20 rounded-full"
                                animate={{ scale: [1, 1.1, 1] }}
                                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                            />
                            <p className="text-white font-bold text-2xl z-10 font-marathi text-center px-4 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                                "{t.traditions.quote.split(',')[0]}, <br /> <span className="text-kesari">{t.traditions.quote.split(',')[1]}</span>"
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default MaharashtraTraditions;
