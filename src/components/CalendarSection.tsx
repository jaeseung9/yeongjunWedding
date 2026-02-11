import { motion } from 'framer-motion';
import { WEDDING_DATA } from '../constants/data';

const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0 },
};

export default function CalendarSection() {
    const { wedding } = WEDDING_DATA;
    const weddingDate = new Date(wedding.dateISO);
    const year = wedding.calendar.year;
    const month = wedding.calendar.month;

    // D-Day calculation
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const target = new Date(weddingDate);
    target.setHours(0, 0, 0, 0);
    const diffTime = target.getTime() - today.getTime();
    const dDay = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    // Calendar generation
    const firstDay = new Date(year, month - 1, 1).getDay();
    const daysInMonth = new Date(year, month, 0).getDate();
    const weddingDay = weddingDate.getDate();

    const weeks: (number | null)[][] = [];
    let currentWeek: (number | null)[] = [];

    for (let i = 0; i < firstDay; i++) {
        currentWeek.push(null);
    }

    for (let day = 1; day <= daysInMonth; day++) {
        currentWeek.push(day);
        if (currentWeek.length === 7) {
            weeks.push(currentWeek);
            currentWeek = [];
        }
    }

    if (currentWeek.length > 0) {
        while (currentWeek.length < 7) {
            currentWeek.push(null);
        }
        weeks.push(currentWeek);
    }

    const dayHeaders = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

    return (
        <section className="py-24 px-6 bg-ivory/30">
            <div className="max-w-md mx-auto">
                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-12"
                >
                    <span className="font-display text-gold text-lg tracking-[0.2em] block mb-2">CALENDAR</span>
                    <h2 className="font-serif text-3xl text-deep-brown">
                        {year}. {String(month).padStart(2, '0')}
                    </h2>
                </motion.div>

                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="mb-12"
                >
                    {/* Day headers - English Caps */}
                    <div className="grid grid-cols-7 gap-1 mb-6 border-b border-warm-gray/20 pb-4">
                        {dayHeaders.map((day, idx) => (
                            <div
                                key={day}
                                className={`text-center text-[10px] tracking-widest font-light py-1 ${idx === 0 ? 'text-red-400' : 'text-warm-gray'
                                    }`}
                            >
                                {day}
                            </div>
                        ))}
                    </div>

                    {/* Calendar days */}
                    {weeks.map((week, weekIdx) => (
                        <div key={weekIdx} className="grid grid-cols-7 gap-1 text-base font-serif">
                            {week.map((day, dayIdx) => {
                                const isWeddingDay = day === weddingDay;
                                const isSunday = dayIdx === 0;

                                return (
                                    <div
                                        key={dayIdx}
                                        className={`text-center py-3 relative ${day === null
                                            ? ''
                                            : isWeddingDay
                                                ? 'text-white font-medium z-10'
                                                : isSunday
                                                    ? 'text-red-400 opacity-80'
                                                    : 'text-charcoal opacity-80'
                                            }`}
                                    >
                                        {isWeddingDay && (
                                            <motion.div
                                                initial={{ scale: 0 }}
                                                whileInView={{ scale: 1 }}
                                                transition={{ type: "spring", bounce: 0.5, delay: 0.5 }}
                                                className="absolute w-8 h-8 rounded-full bg-deep-brown -z-10 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
                                            />
                                        )}
                                        <span>{day}</span>
                                    </div>
                                );
                            })}
                        </div>
                    ))}
                </motion.div>

                {/* D-Day - Minimal typographic style */}
                <motion.div
                    variants={fadeInUp}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.8, delay: 0.3 }}
                    className="text-center"
                >
                    <div className="inline-block py-2 px-6 border-y border-gold-light/40">
                        <span className="font-display text-2xl text-deep-brown mr-2">
                            {wedding.date}
                        </span>
                        <span className="font-serif text-gold text-lg italic">
                            {wedding.time}
                        </span>
                    </div>

                    <p className="text-warm-gray text-xs tracking-[0.2em] mt-6 uppercase">
                        {dDay > 0
                            ? `Only ${dDay} days left`
                            : dDay === 0
                                ? 'Today is the day'
                                : `Happily ever after +${Math.abs(dDay)}`}
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
