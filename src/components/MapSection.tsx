import { motion } from 'framer-motion';
import { WEDDING_DATA } from '../constants/data';
import { showToast } from '../utils/toast';

const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
};

export default function MapSection() {
    const { venue } = WEDDING_DATA;

    const copyAddress = async () => {
        try {
            await navigator.clipboard.writeText(venue.roadAddress);
            showToast('주소가 복사되었습니다');
        } catch {
            const textarea = document.createElement('textarea');
            textarea.value = venue.roadAddress;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            showToast('주소가 복사되었습니다');
        }
    };

    return (
        <section className="py-24 px-6 bg-white">
            <div className="max-w-md mx-auto">
                {/* Section Title */}
                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-12"
                >
                    <span className="font-display text-gold text-lg tracking-[0.2em] block mb-2">LOCATION</span>
                    <h2 className="font-serif text-3xl text-deep-brown">오시는 길</h2>
                </motion.div>

                {/* Venue Info */}
                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-center mb-10"
                >
                    <h3 className="font-serif text-xl text-deep-brown mb-2">{venue.name} {venue.hall}</h3>
                    <p className="font-serif text-base text-charcoal/80 mb-1">{venue.roadAddress}</p>
                    <p className="text-sm text-warm-gray font-light tracking-wide">{venue.tel}</p>
                </motion.div>

                {/* Map Image Link */}
                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="mb-8 overflow-hidden rounded-lg shadow-lg border border-gray-100"
                >
                    <a
                        href={venue.mapLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block w-full relative group cursor-pointer"
                    >
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors z-10 flex items-center justify-center">
                            <span className="bg-white/90 px-4 py-2 rounded-full text-xs tracking-widest text-deep-brown opacity-0 group-hover:opacity-100 transition-opacity shadow-sm font-light">
                                TAP TO OPEN MAP
                            </span>
                        </div>
                        <img
                            src={venue.mapImage}
                            alt="약도"
                            className="w-full h-auto object-cover"
                        />
                    </a>
                </motion.div>

                {/* Actions */}
                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="space-y-3"
                >
                    <button
                        onClick={copyAddress}
                        className="w-full py-4 border border-deep-brown/10 bg-ivory text-deep-brown text-sm hover:bg-deep-brown hover:text-white transition-colors tracking-wide flex items-center justify-center gap-2"
                    >
                        <span>주소 복사하기</span>
                        <CopyIcon />
                    </button>

                    <div className="grid grid-cols-3 gap-3 pt-4">
                        <MapButton
                            label="Kakao Map"
                            url={venue.kakaoMapUrl}
                            color="#FEE500"
                        />
                        <MapButton
                            label="Naver Map"
                            url={venue.naverMapUrl}
                            color="#03C75A"
                        />
                        <MapButton
                            label="T Map"
                            url={venue.tmapUrl}
                            color="#EF4135"
                        />
                    </div>
                </motion.div>
            </div>
        </section>
    );
}

function MapButton({ label, url, color }: { label: string, url: string, color: string }) {
    return (
        <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex flex-col items-center justify-center gap-2 py-3 bg-white border border-gray-100 hover:border-gold/30 transition-colors group"
        >
            <div
                className="w-2 h-2 rounded-full mb-1 group-hover:scale-150 transition-transform duration-300"
                style={{ backgroundColor: color }}
            />
            <span
                className="text-[10px] tracking-widest font-light uppercase transition-colors"
                style={{ color: 'var(--color-warm-gray)' }}
            >
                {label}
            </span>
        </a>
    );
}

function CopyIcon() {
    return (
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
        </svg>
    );
}
