import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WEDDING_DATA } from '../constants/data';
import { showToast } from '../utils/toast';

const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
};

export default function AccountSection() {
    const { accounts } = WEDDING_DATA;
    const [activeTab, setActiveTab] = useState<'groom' | 'bride' | null>(null);

    const copyAccount = async (number: string) => {
        try {
            await navigator.clipboard.writeText(number);
            showToast('계좌번호가 복사되었습니다');
        } catch {
            const textarea = document.createElement('textarea');
            textarea.value = number;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            showToast('계좌번호가 복사되었습니다');
        }
    };

    const toggleTab = (tab: 'groom' | 'bride') => {
        if (activeTab === tab) {
            setActiveTab(null);
        } else {
            setActiveTab(tab);
        }
    };

    return (
        <section className="py-24 px-6 bg-white">
            <div className="max-w-md mx-auto">
                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-12"
                >
                    <span className="font-display text-gold text-lg tracking-[0.2em] block mb-2">ACCOUNT</span>
                    <h2 className="font-serif text-3xl text-deep-brown">마음 전하실 곳</h2>
                </motion.div>

                {/* Custom Button Group */}
                <div className="flex gap-4 justify-center mb-8 px-2">
                    <AccountButton
                        label="신 랑 측"
                        subLabel="계좌번호"
                        isActive={activeTab === 'groom'}
                        onClick={() => toggleTab('groom')}
                    />
                    <AccountButton
                        label="신 부 측"
                        subLabel="계좌번호"
                        isActive={activeTab === 'bride'}
                        onClick={() => toggleTab('bride')}
                    />
                </div>

                <div className="mt-12 text-center mb-8">
                    <p className="font-serif text-warm-gray/60 text-sm">
                        축하의 마음을 담아 축의금을 전달해 보세요
                    </p>
                </div>

                {/* Content Area */}
                <AnimatePresence mode='wait'>
                    {activeTab === 'groom' && (
                        <motion.div
                            key="groom"
                            initial={{ opacity: 0, y: 10, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: 'auto' }}
                            exit={{ opacity: 0, y: 10, height: 0 }}
                            className="overflow-hidden bg-ivory/30 rounded-xl p-6 border border-warm-gray/10"
                        >
                            <div className="space-y-4">
                                {accounts.groom.map((account, idx) => (
                                    <AccountRow key={idx} account={account} onCopy={copyAccount} />
                                ))}
                            </div>
                        </motion.div>
                    )}
                    {activeTab === 'bride' && (
                        <motion.div
                            key="bride"
                            initial={{ opacity: 0, y: 10, height: 0 }}
                            animate={{ opacity: 1, y: 0, height: 'auto' }}
                            exit={{ opacity: 0, y: 10, height: 0 }}
                            className="overflow-hidden bg-ivory/30 rounded-xl p-6 border border-warm-gray/10"
                        >
                            <div className="space-y-4">
                                {accounts.bride.map((account, idx) => (
                                    <AccountRow key={idx} account={account} onCopy={copyAccount} />
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

            </div>
        </section>
    );
}

function AccountButton({ label, subLabel, isActive, onClick }: { label: string, subLabel: string, isActive: boolean, onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className={`
                relative w-full max-w-[180px] py-4 px-2 rounded-full transition-all duration-300 group
                ${isActive
                    ? 'bg-deep-brown shadow-lg scale-105'
                    : 'bg-[#B0ACA0] hover:bg-[#A09C90]'
                }
            `}
        >
            {/* Left Arrow */}
            <span className="absolute left-4 top-1/2 -translate-y-1/2">
                <svg width="6" height="10" viewBox="0 0 6 10" fill="none">
                    <path d="M5 1L1 5L5 9" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </span>

            {/* Content */}
            <div className="flex flex-col items-center justify-center text-white">
                <span className="text-base font-serif tracking-widest mb-1">{label}</span>
                <span className="text-sm font-light tracking-wider opacity-90">{subLabel}</span>
            </div>

            {/* Right Arrow */}
            <span className="absolute right-4 top-1/2 -translate-y-1/2">
                <svg width="6" height="10" viewBox="0 0 6 10" fill="none">
                    <path d="M1 1L5 5L1 9" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
            </span>
        </button>
    )
}

function AccountRow({
    account,
    onCopy,
}: {
    account: { bank: string; number: string; holder: string };
    onCopy: (number: string) => void;
}) {
    return (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between py-4 px-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow gap-3">
            <div className="flex flex-col">
                <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-bold text-deep-brown">{account.bank}</span>
                    <span className="text-sm text-warm-gray">{account.holder}</span>
                </div>
                <span className="font-serif text-base text-charcoal tracking-wide">{account.number}</span>
            </div>
            <button
                onClick={() => onCopy(account.number)}
                className="w-full sm:w-auto px-6 py-3 bg-ivory border border-gold-light/30 text-gold text-xs tracking-widest hover:bg-gold hover:text-white transition-all rounded flex items-center justify-center gap-2"
            >
                <span>COPY</span>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                    <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                </svg>
            </button>
        </div>
    );
}
