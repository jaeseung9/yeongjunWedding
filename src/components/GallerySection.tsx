import { useState } from 'react';
import { motion } from 'framer-motion';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import { WEDDING_DATA } from '../constants/data';

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
};

export default function GallerySection() {
    const { gallery } = WEDDING_DATA;
    const [lightboxOpen, setLightboxOpen] = useState(false);
    const [lightboxIndex, setLightboxIndex] = useState(0);

    const openLightbox = (index: number) => {
        setLightboxIndex(index);
        setLightboxOpen(true);
    };

    return (
        <section className="py-24 bg-ivory">
            <div className="max-w-md mx-auto">
                {/* Section Title - Left Aligned Modern Style */}
                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.8 }}
                    className="mb-12 px-6"
                >
                    <span className="font-display text-gold text-sm tracking-widest block mb-2">GALLERY</span>
                    <h2 className="font-serif text-3xl text-deep-brown">우리의 순간들</h2>
                </motion.div>

                {/* Masonry-style Grid */}
                <div className="grid grid-cols-2 gap-2 px-4">
                    {gallery.map((src, index) => (
                        <motion.div
                            key={index}
                            variants={fadeInUp}
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: '-50px' }}
                            transition={{ duration: 0.6, delay: index * 0.1 }}
                            className={`relative overflow-hidden cursor-pointer group rounded-lg ${index === 0 ? 'col-span-2 aspect-[16/9]' : 'aspect-[3/4]'
                                } ${index === 3 ? 'col-span-2 aspect-[21/9]' : ''}`}
                            onClick={() => openLightbox(index)}
                        >
                            <img
                                src={src}
                                alt={`웨딩 사진 ${index + 1}`}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                loading="lazy"
                            />
                            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                        </motion.div>
                    ))}
                </div>

                <div className="mt-12 text-center text-warm-gray text-xs tracking-widest font-light">
                    TOUCH TO VIEW FULL SCREEN
                </div>
            </div>

            {/* Lightbox */}
            <Lightbox
                open={lightboxOpen}
                close={() => setLightboxOpen(false)}
                index={lightboxIndex}
                slides={gallery.map((src) => ({ src }))}
            />
        </section>
    );
}
