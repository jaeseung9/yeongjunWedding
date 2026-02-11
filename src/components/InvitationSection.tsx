import { motion } from 'framer-motion';
import { WEDDING_DATA } from '../constants/data';

const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
};

export default function InvitationSection() {
    const { greeting, groom, bride } = WEDDING_DATA;

    return (
        <section className="py-24 px-6 bg-white">
            <div className="max-w-md mx-auto relative">
                {/* Decorative Elements */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-16 bg-gradient-to-b from-transparent to-gold opacity-50" />

                {/* Section Title */}
                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16 pt-20"
                >
                    <span className="font-display text-gold text-lg tracking-[0.2em] block mb-2">INVITATION</span>
                    <h2 className="font-serif text-3xl text-deep-brown font-light">{greeting.title}</h2>
                </motion.div>

                {/* Greeting Message - Card Style */}
                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="mb-20 px-4"
                >
                    <p className="font-serif text-[15px] leading-9 text-charcoal/80 whitespace-pre-line text-center">
                        {greeting.message}
                    </p>
                </motion.div>

                {/* Parents Info - Minimal & Clean */}
                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="bg-ivory/50 py-10 px-8 rounded-[40px] border border-gold-light/20"
                >
                    {/* Groom Parents */}
                    <div className="flex flex-col items-center gap-1 mb-8">
                        <div className="flex items-center gap-2 text-deep-brown mb-1">
                            <span className="font-serif text-lg">{groom.father.name}</span>
                            <span className="text-xs text-warm-gray">·</span>
                            <span className="font-serif text-lg">{groom.mother.name}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-warm-gray">
                            <span>의</span>
                            <span className="text-charcoal">{groom.rank}</span>
                            <span className="font-serif text-xl text-deep-brown font-medium ml-1">{groom.firstName}</span>
                        </div>
                    </div>

                    <div className="w-full h-px bg-gold-light/30 mb-8" />

                    {/* Bride Parents */}
                    <div className="flex flex-col items-center gap-1">
                        <div className="flex items-center gap-2 text-deep-brown mb-1">
                            <span className="font-serif text-lg">{bride.father.name}</span>
                            <span className="text-xs text-warm-gray">·</span>
                            <span className="font-serif text-lg">{bride.mother.name}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-warm-gray">
                            <span>의</span>
                            <span className="text-charcoal">{bride.rank}</span>
                            <span className="font-serif text-xl text-deep-brown font-medium ml-1">{bride.firstName}</span>
                        </div>
                    </div>

                    {/* Call Buttons - Integrated */}
                    <div className="mt-10 flex gap-3 justify-center">
                        <a href={`tel:${groom.phone}`} className="p-3 rounded-full border border-gold-light/50 text-gold hover:bg-gold hover:text-white transition-all">
                            <span className="sr-only">신랑측 연락하기</span>
                            <PhoneIcon />
                        </a>
                        <a href={`tel:${bride.phone}`} className="p-3 rounded-full border border-gold-light/50 text-gold hover:bg-gold hover:text-white transition-all">
                            <span className="sr-only">신부측 연락하기</span>
                            <PhoneIcon />
                        </a>
                    </div>
                </motion.div>

            </div>
        </section>
    );
}

function PhoneIcon() {
    return (
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
    );
}
