import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';

const SweetCard = ({ title, description, color, shapeClass, glowColor, imageSrc }) => {
    return (
        <motion.div
            className="bg-white/5 backdrop-blur-md p-6 rounded-2xl shadow-xl border border-white/10 flex flex-col items-center text-center hover:bg-white/10 transition-all duration-300 group cursor-pointer relative overflow-hidden"
            whileHover={{ y: -10 }}
        >
            {/* Glow Background */}
            <div className={`absolute inset-0 bg-gradient-to-br ${glowColor} opacity-0 group-hover:opacity-20 transition-opacity duration-500`}></div>

            <div className={`w-28 h-28 mb-6 ${shapeClass} flex items-center justify-center shadow-[0_0_15px_rgba(0,0,0,0.5)] relative z-10 group-hover:scale-110 transition-transform duration-300 overflow-hidden`}>
                {imageSrc ? (
                    <img src={imageSrc} alt={title} className="w-full h-full object-cover rounded-full" />
                ) : (
                    <>
                        {/* Texture overlay for sesame effect */}
                        <div className="absolute inset-0 opacity-40 mix-blend-overlay"
                            style={{
                                backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)',
                                backgroundSize: '4px 4px'
                            }}>
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent rounded-inherit"></div>
                    </>
                )}
            </div>

            <h3 className="text-2xl font-bold text-yellow-100 font-marathi mb-3 z-10 drop-shadow-md">{title}</h3>
            <p className="text-gray-300 text-sm font-marathi z-10 leading-relaxed">{description}</p>
        </motion.div>
    );
};

const TilgulSection = () => {
    const { t } = useLanguage();

    return (
        <section className="py-24 px-4 md:px-20 relative z-10 bg-[#0F0518]">
            <div className="max-w-6xl mx-auto">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 to-orange-500 font-marathi drop-shadow-lg py-2 leading-relaxed">
                        {t.tilgul.title}
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent mx-auto mt-4 rounded-full"></div>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                    <SweetCard
                        title={t.tilgul.items[0].title}
                        description={t.tilgul.items[0].description}
                        color="bg-amber-600"
                        shapeClass="rounded-full bg-transparent border-0"
                        glowColor="from-orange-500 to-red-500"
                        imageSrc="/assets/tilgul_ladoo.png"
                    />
                    <SweetCard
                        title={t.tilgul.items[1].title}
                        description={t.tilgul.items[1].description}
                        color="bg-yellow-600"
                        shapeClass="rounded-md bg-transparent border-0 rotate-3"
                        glowColor="from-yellow-400 to-orange-500"
                        imageSrc="/assets/sesame_chikki.png"
                    />
                    <SweetCard
                        title={t.tilgul.items[2].title}
                        description={t.tilgul.items[2].description}
                        color="bg-white"
                        shapeClass="rounded-full bg-transparent border-0 ring-0"
                        glowColor="from-white to-blue-200"
                        imageSrc="/assets/halwa.png"
                    />
                </div>
            </div>
        </section>
    );
};

export default TilgulSection;
