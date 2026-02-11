import { motion } from 'framer-motion';
import { WEDDING_DATA } from '../constants/data';
import { showToast } from '../utils/toast';

const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
};

export default function FooterSection() {
    const { groom, bride } = WEDDING_DATA;

    const shareLink = () => {
        const url = window.location.href;
        if (navigator.share) {
            navigator.share({
                title: `${groom.fullName} ❤️ ${bride.fullName} 결혼식에 초대합니다`,
                url: url,
            }).catch(() => {
                // User cancelled
            });
        } else {
            navigator.clipboard.writeText(url).then(() => {
                showToast('링크가 복사되었습니다');
            }).catch(() => {
                showToast('링크 복사에 실패했습니다');
            });
        }
    };

    const shareKakao = () => {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const Kakao = (window as any).Kakao;
        if (Kakao && Kakao.isInitialized()) {
            Kakao.Share.sendDefault({
                objectType: 'feed',
                content: {
                    title: `${groom.fullName} ❤️ ${bride.fullName} 결혼합니다`,
                    description: WEDDING_DATA.ogDescription,
                    imageUrl: window.location.origin + '/thumbnail.jpg',
                    link: {
                        mobileWebUrl: window.location.href,
                        webUrl: window.location.href,
                    },
                },
                buttons: [
                    {
                        title: '청첩장 보기',
                        link: {
                            mobileWebUrl: window.location.href,
                            webUrl: window.location.href,
                        },
                    },
                ],
            });
        } else {
            shareLink();
            showToast('카카오톡 공유는 API키 설정 후 사용 가능합니다');
        }
    };

    return (
        <section className="py-24 px-6 bg-ivory relative overflow-hidden">
            <div className="max-w-md mx-auto relative z-10">
                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <span className="font-display text-gold text-lg tracking-[0.2em] block mb-6">SHARE</span>
                    <div className="flex justify-center gap-6">
                        <button
                            onClick={shareKakao}
                            className="w-14 h-14 rounded-full bg-[#FAE100] flex items-center justify-center hover:scale-110 transition-transform shadow-lg shadow-yellow-200/50"
                        >
                            <svg width="24" height="24" viewBox="0 0 24 24" fill="#3C1E1E">
                                <path d="M12 3C6.48 3 2 6.58 2 10.94c0 2.8 1.86 5.27 4.66 6.67-.15.53-.95 3.4-.98 3.62 0 0-.02.17.09.23.11.07.24.01.24.01.32-.04 3.7-2.44 4.28-2.86.56.08 1.13.13 1.71.13 5.52 0 10-3.58 10-7.94S17.52 3 12 3z" />
                            </svg>
                        </button>

                        <button
                            onClick={shareLink}
                            className="w-14 h-14 rounded-full bg-white flex items-center justify-center hover:scale-110 transition-transform shadow-lg shadow-gray-200/50 border border-gray-100"
                        >
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2C2622" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71" />
                                <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
                            </svg>
                        </button>
                    </div>
                </motion.div>

                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-center"
                >
                    <p className="font-display text-4xl text-deep-brown opacity-20 mb-4">
                        Thank You
                    </p>
                    <p className="font-serif text-charcoal/60 text-sm">
                        저희의 시작을 함께해주셔서 감사합니다
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
