import { useRef, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { NavLink } from 'react-router-dom';
import { stats, programs, testimonials, partners, why_choose_us, placedStudentsUrl } from '@/lib/data';
import CompanyCarousel from '@/components/company-carousel';
import Footer from '@/components/footer';
import { FaGraduationCap, FaIndustry, FaLaptopCode, FaBriefcase, FaChalkboardTeacher, FaTools, FaArrowRight, FaQuoteLeft, FaTrophy, FaUserGraduate } from 'react-icons/fa';
import { MdOutlineVerified, MdSchool, MdWork, MdTrendingUp, MdGroups, MdWorkspacePremium } from 'react-icons/md';
import { IoRocketSharp, IoCheckmarkCircle } from 'react-icons/io5';
import { HiSparkles } from 'react-icons/hi2';
import { Trophy, Users, TrendingUp, Building2 } from 'lucide-react';

const programIcons: Record<number, React.ReactNode> = {
    1: <FaGraduationCap size={26} />,
    2: <FaLaptopCode size={26} />,
    3: <FaChalkboardTeacher size={26} />,
    4: <FaTools size={26} />,
    5: <FaBriefcase size={26} />,
    6: <FaIndustry size={26} />,
};

const cardGradients = [
    { border: 'border-orange-500/30', bg: 'from-orange-500/15 to-transparent', glow: 'bg-orange-500/10', icon: 'text-orange-400' },
    { border: 'border-blue-500/30',   bg: 'from-blue-500/15 to-transparent',   glow: 'bg-blue-500/10',   icon: 'text-blue-400'   },
    { border: 'border-purple-500/30', bg: 'from-purple-500/15 to-transparent', glow: 'bg-purple-500/10', icon: 'text-purple-400' },
    { border: 'border-emerald-500/30',bg: 'from-emerald-500/15 to-transparent',glow: 'bg-emerald-500/10',icon: 'text-emerald-400'},
    { border: 'border-pink-500/30',   bg: 'from-pink-500/15 to-transparent',   glow: 'bg-pink-500/10',   icon: 'text-pink-400'   },
    { border: 'border-cyan-500/30',   bg: 'from-cyan-500/15 to-transparent',   glow: 'bg-cyan-500/10',   icon: 'text-cyan-400'   },
];

const courses = [
    { label: 'Data Science & Gen AI', emoji: '🤖', color: 'from-orange-500/20 to-orange-500/5 border-orange-500/40', tag: 'Most Popular' },
    { label: 'Full Stack Java',        emoji: '☕', color: 'from-blue-500/20 to-blue-500/5 border-blue-500/40',   tag: 'High Demand'  },
    { label: 'Full Stack Python',      emoji: '🐍', color: 'from-emerald-500/20 to-emerald-500/5 border-emerald-500/40', tag: 'Trending'   },
    { label: 'Embedded Systems & IoT', emoji: '🔌', color: 'from-purple-500/20 to-purple-500/5 border-purple-500/40', tag: 'Industry Pick'},
];

const steps = [
    { n: '01', icon: '📋', label: 'Enroll',      desc: 'Pick your program' },
    { n: '02', icon: '🎓', label: 'Learn',        desc: 'Expert-led hands-on training' },
    { n: '03', icon: '💻', label: 'Build',        desc: 'Real projects & mock interviews' },
    { n: '04', icon: '🏆', label: 'Get Placed',   desc: '200+ hiring partners' },
];

export default function Home() {
    const heroRef        = useRef(null);
    const statsRef       = useRef(null);
    const programsRef    = useRef(null);
    const whyRef         = useRef(null);
    const companiesRef   = useRef(null);
    const placementRef   = useRef(null);
    const testimonialsRef= useRef(null);
    const ctaRef         = useRef(null);

    const heroInView         = useInView(heroRef,         { once: true });
    const statsInView        = useInView(statsRef,        { once: true });
    const programsInView     = useInView(programsRef,     { once: true });
    const whyInView          = useInView(whyRef,          { once: true });
    const companiesInView    = useInView(companiesRef,    { once: true });
    const placementInView    = useInView(placementRef,    { once: true });
    const testimonialsInView = useInView(testimonialsRef, { once: true });
    const ctaInView          = useInView(ctaRef,          { once: true });

    const [activeTab, setActiveTab] = useState(0);
    const [lightbox, setLightbox]   = useState<string | null>(null);
    const featured = testimonials.slice(0, 6);

    return (
        <div className="flex flex-col bg-background w-full overflow-x-hidden">

            {/* ════════════════════════════════════════════════
                HERO
            ════════════════════════════════════════════════ */}
            <section
                ref={heroRef}
                className="relative min-h-screen flex flex-col items-center justify-center px-6 md:px-16 text-center pt-36 pb-20 overflow-hidden"
            >
                {/* Layered background */}
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(252,128,38,0.12)_0%,transparent_60%)]" />
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_80%,rgba(0,162,232,0.10)_0%,transparent_50%)]" />
                    {/* Grid lines */}
                    <div className="absolute inset-0 opacity-[0.04]"
                        style={{ backgroundImage: 'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
                </div>

                {/* Badge */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }} animate={heroInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }}
                    className="inline-flex items-center gap-2 bg-primary-foreground/10 border border-primary-foreground/30 px-4 py-1.5 rounded-full mb-8"
                >
                    <HiSparkles className="text-primary-foreground" size={14} />
                    <span className="text-primary-foreground text-xs font-bold tracking-widest uppercase">India's #1 Tech Career Training Institute</span>
                </motion.div>

                {/* Headline */}
                <motion.h1
                    initial={{ opacity: 0, y: 40 }} animate={heroInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.15 }}
                    className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-foreground leading-[1.05] mb-6 max-w-5xl"
                >
                    Launch Your<br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-foreground via-orange-300 to-primary-foreground">
                        Dream Tech
                    </span>{' '}
                    Career
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }} animate={heroInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.7, delay: 0.25 }}
                    className="text-base md:text-xl text-muted-foreground max-w-2xl leading-relaxed mb-10"
                >
                    Industry-driven training in Data Science, Full Stack, Embedded Systems & AI.
                    Hands-on projects. Expert mentors. <span className="text-foreground font-semibold">94% placement rate.</span>
                </motion.p>

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }} animate={heroInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.35 }}
                    className="flex flex-col sm:flex-row gap-4 mb-16"
                >
                    <NavLink to="/contact">
                        <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                            className="flex items-center gap-2 px-8 py-4 bg-primary-foreground text-black font-bold rounded-xl text-base shadow-lg shadow-primary-foreground/20 hover:shadow-primary-foreground/40 transition-all"
                        >
                            <IoRocketSharp size={18} /> Start Learning Today
                        </motion.button>
                    </NavLink>
                    <NavLink to="/placement">
                        <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                            className="flex items-center gap-2 px-8 py-4 bg-card/60 backdrop-blur border border-border text-foreground font-bold rounded-xl text-base hover:border-primary-foreground/40 hover:bg-card transition-all"
                        >
                            View Placements <FaArrowRight size={13} />
                        </motion.button>
                    </NavLink>
                </motion.div>

                {/* Course cards strip */}
                <motion.div
                    initial={{ opacity: 0, y: 40 }} animate={heroInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8, delay: 0.45 }}
                    className="w-full max-w-5xl grid grid-cols-2 md:grid-cols-4 gap-4"
                >
                    {courses.map((c, i) => (
                        <NavLink key={i} to="/contact">
                            <motion.div whileHover={{ y: -4, scale: 1.02 }} transition={{ type: 'spring', stiffness: 300 }}
                                className={`relative bg-gradient-to-br ${c.color} border rounded-2xl p-5 text-left cursor-pointer overflow-hidden group`}
                            >
                                <span className="absolute top-3 right-3 text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/10 text-white/70">{c.tag}</span>
                                <div className="text-3xl mb-3">{c.emoji}</div>
                                <p className="text-foreground font-bold text-sm leading-snug">{c.label}</p>
                                <p className="text-muted-foreground text-xs mt-1 flex items-center gap-1">
                                    <IoCheckmarkCircle className="text-emerald-400" size={12} /> Placement-Ready
                                </p>
                            </motion.div>
                        </NavLink>
                    ))}
                </motion.div>

                {/* Floating trust pill */}
                <motion.div
                    initial={{ opacity: 0 }} animate={heroInView ? { opacity: 1 } : {}} transition={{ delay: 0.9 }}
                    className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground"
                >
                    {['15,000+ Students Placed', '200+ Hiring Partners', '94% Placement Rate', '25+ Years Experience'].map((t, i) => (
                        <span key={i} className="flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary-foreground" />
                            {t}
                        </span>
                    ))}
                </motion.div>
            </section>

            {/* ════════════════════════════════════════════════
                STATS
            ════════════════════════════════════════════════ */}
            <section ref={statsRef} className="relative w-full px-6 md:px-16 py-8">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {stats.map((stat, i) => (
                            <motion.div key={i}
                                initial={{ opacity: 0, y: 30 }} animate={statsInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.5, delay: i * 0.1 }}
                                className="relative bg-card border border-border rounded-2xl p-7 text-center overflow-hidden group hover:border-primary-foreground/40 transition-all"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-primary-foreground/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                <div className={`text-4xl md:text-5xl font-black ${stat.color} mb-1`}>{stat.number}</div>
                                <div className="text-muted-foreground text-xs uppercase tracking-widest font-medium">{stat.label}</div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ════════════════════════════════════════════════
                PROGRAMS — Bento-style grid
            ════════════════════════════════════════════════ */}
            <section ref={programsRef} className="w-full px-6 md:px-16 py-24">
                <div className="max-w-7xl mx-auto">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={programsInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }} className="text-center mb-16"
                    >
                        <div className="inline-flex items-center gap-2 bg-card/60 border border-border px-4 py-1.5 rounded-full mb-5">
                            <MdSchool className="text-secondary-foreground" size={15} />
                            <span className="text-foreground text-xs font-bold tracking-widest uppercase">Our Programs</span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black text-foreground mb-4">
                            Programs Built for <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-foreground to-orange-300">Industry</span>
                        </h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            Every program is designed with direct input from hiring companies — so you learn exactly what employers need.
                        </p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {programs.map((program, i) => {
                            const g = cardGradients[i % cardGradients.length];
                            return (
                                <motion.div key={program.id}
                                    initial={{ opacity: 0, y: 30 }} animate={programsInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ duration: 0.5, delay: i * 0.08 }}
                                    className={`relative group bg-gradient-to-br ${g.bg} border ${g.border} rounded-2xl p-7 hover:scale-[1.02] transition-all overflow-hidden cursor-pointer`}
                                >
                                    {/* Glow blob */}
                                    <div className={`absolute -top-6 -right-6 w-24 h-24 ${g.glow} rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity`} />
                                    <div className={`${g.icon} mb-5 relative`}>{programIcons[program.id]}</div>
                                    <h3 className="text-foreground font-bold text-lg mb-4 relative">{program.title}</h3>
                                    {program.courses?.length ? (
                                        <ul className="space-y-2 relative">
                                            {program.courses.slice(0, 4).map(course => (
                                                <li key={course.id}>
                                                    <NavLink to={`/programs/${course.slug}`}
                                                        className="flex items-start gap-2 text-muted-foreground text-xs hover:text-foreground transition-colors group/link"
                                                    >
                                                        <FaArrowRight size={9} className="mt-0.5 flex-shrink-0 opacity-50 group-hover/link:opacity-100 transition-opacity" />
                                                        {course.name}
                                                    </NavLink>
                                                </li>
                                            ))}
                                            {program.courses.length > 4 && (
                                                <li className="text-xs text-muted-foreground/60 pl-3.5">+{program.courses.length - 4} more</li>
                                            )}
                                        </ul>
                                    ) : (
                                        <NavLink to={`/${program.slug}`}
                                            className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors"
                                        >
                                            Learn more <FaArrowRight size={9} />
                                        </NavLink>
                                    )}
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ════════════════════════════════════════════════
                WHY ECHOBRAINS
            ════════════════════════════════════════════════ */}
            <section ref={whyRef} className="w-full px-6 md:px-16 py-24 relative">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(0,162,232,0.06)_0%,transparent_60%)] pointer-events-none" />
                <div className="max-w-7xl mx-auto relative">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={whyInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }} className="text-center mb-16"
                    >
                        <div className="inline-flex items-center gap-2 bg-card/60 border border-border px-4 py-1.5 rounded-full mb-5">
                            <MdTrendingUp className="text-primary-foreground" size={15} />
                            <span className="text-foreground text-xs font-bold tracking-widest uppercase">Why EchoBrains</span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black text-foreground mb-4">
                            Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary-foreground to-blue-300">Competitive Edge</span>
                        </h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">{why_choose_us.missionStatement}</p>
                    </motion.div>

                    {/* Value cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-16">
                        {why_choose_us.valueProposition.map((item, i) => (
                            <motion.div key={i}
                                initial={{ opacity: 0, y: 20 }} animate={whyInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.5, delay: i * 0.08 }}
                                className="bg-card border border-border rounded-2xl p-7 hover:border-secondary-foreground/40 transition-all group relative overflow-hidden"
                            >
                                <div className="absolute inset-0 bg-gradient-to-br from-secondary-foreground/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                                <div className="relative w-11 h-11 rounded-xl bg-secondary-foreground/10 flex items-center justify-center mb-5 group-hover:bg-secondary-foreground/20 transition-colors">
                                    <MdOutlineVerified size={22} className="text-secondary-foreground" />
                                </div>
                                <h3 className="text-foreground font-bold text-base mb-2 relative">{item.title}</h3>
                                <p className="text-muted-foreground text-sm leading-relaxed relative">{item.description}</p>
                            </motion.div>
                        ))}
                    </div>

                    {/* Placement journey */}
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={whyInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.7, delay: 0.3 }}
                        className="bg-card border border-border rounded-3xl p-10 md:p-14"
                    >
                        <h3 className="text-2xl md:text-3xl font-black text-foreground text-center mb-12">
                            Your Path to <span className="text-primary-foreground">Placement</span>
                        </h3>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            {steps.map((s, i) => (
                                <div key={i} className="text-center relative">
                                    {i < 3 && (
                                        <div className="hidden md:block absolute top-8 left-[58%] right-[-42%] h-px bg-gradient-to-r from-primary-foreground/50 to-transparent" />
                                    )}
                                    <div className="relative w-16 h-16 mx-auto mb-4">
                                        <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-foreground/20 to-secondary-foreground/20 blur-md" />
                                        <div className="relative w-full h-full rounded-full bg-card border-2 border-border flex items-center justify-center text-2xl">
                                            {s.icon}
                                        </div>
                                    </div>
                                    <p className="text-primary-foreground text-[10px] font-black tracking-widest mb-1">STEP {s.n}</p>
                                    <p className="text-foreground font-bold text-sm mb-1">{s.label}</p>
                                    <p className="text-muted-foreground text-xs">{s.desc}</p>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ════════════════════════════════════════════════
                HIRING PARTNERS
            ════════════════════════════════════════════════ */}
            <section ref={companiesRef} className="w-full py-24">
                <motion.div initial={{ opacity: 0, y: 30 }} animate={companiesInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ duration: 0.6 }} className="text-center mb-12 px-6"
                >
                    <div className="inline-flex items-center gap-2 bg-card/60 border border-border px-4 py-1.5 rounded-full mb-5">
                        <MdWork className="text-secondary-foreground" size={15} />
                        <span className="text-foreground text-xs font-bold tracking-widest uppercase">Hiring Partners</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">
                        200+ Companies <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-foreground to-orange-300">Actively Hiring</span>
                    </h2>
                    <p className="text-muted-foreground text-base max-w-xl mx-auto">
                        From startups to Fortune 500s — our graduates are placed across every major tech domain.
                    </p>
                </motion.div>
                <CompanyCarousel companies={partners} speed={50} gap={48} />
            </section>

            {/* ════════════════════════════════════════════════
                PLACEMENT RECORDS
            ════════════════════════════════════════════════ */}
            <section ref={placementRef} className="w-full px-6 md:px-16 py-24 relative">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_0%,rgba(245,158,11,0.07)_0%,transparent_60%)] pointer-events-none" />
                <div className="max-w-7xl mx-auto relative">

                    {/* Section header */}
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={placementInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }} className="text-center mb-14"
                    >
                        <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 px-4 py-1.5 rounded-full mb-5">
                            <FaTrophy className="text-amber-400" size={13} />
                            <span className="text-amber-400 text-xs font-bold tracking-widest uppercase">Placement Records</span>
                        </div>
                        <h2 className="text-4xl md:text-6xl font-black text-foreground mb-4">
                            Our Students,{' '}
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500">
                                Their Success
                            </span>
                        </h2>
                        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                            From classrooms to boardrooms — real students, real placements, real impact.
                        </p>
                    </motion.div>

                    {/* Placement stat strip */}
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={placementInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14"
                    >
                        {[
                            { icon: Users,      label: 'Students Placed', value: '500+',  color: 'text-amber-400',   bg: 'bg-amber-500/10',   border: 'border-amber-500/20' },
                            { icon: Building2,  label: 'Hiring Partners', value: '200+',  color: 'text-blue-400',    bg: 'bg-blue-500/10',    border: 'border-blue-500/20'  },
                            { icon: TrendingUp, label: 'Avg Package',     value: '6 LPA', color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20'},
                            { icon: Trophy,     label: 'Top Package',     value: '18 LPA',color: 'text-orange-400',  bg: 'bg-orange-500/10',  border: 'border-orange-500/20'},
                        ].map(({ icon: Icon, label, value, color, bg, border }, i) => (
                            <motion.div key={i}
                                initial={{ opacity: 0, scale: 0.9 }} animate={placementInView ? { opacity: 1, scale: 1 } : {}}
                                transition={{ duration: 0.4, delay: 0.15 + i * 0.08 }}
                                className={`flex flex-col items-center gap-3 rounded-2xl border ${border} ${bg} px-4 py-6 hover:scale-[1.02] transition-all`}
                            >
                                <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${bg}`}>
                                    <Icon className={`h-5 w-5 ${color}`} />
                                </div>
                                <span className={`text-3xl font-black ${color}`}>{value}</span>
                                <span className="text-xs text-muted-foreground uppercase tracking-widest font-medium">{label}</span>
                            </motion.div>
                        ))}
                    </motion.div>

                    {/* Masonry placement image grid — first 8 images */}
                    <div className="columns-2 sm:columns-3 lg:columns-4 gap-4 mb-10">
                        {placedStudentsUrl.slice(0, 8).map((url, i) => (
                            <motion.div key={i}
                                initial={{ opacity: 0, y: 20 }} animate={placementInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.4, delay: 0.2 + i * 0.05 }}
                                onClick={() => setLightbox(url)}
                                className="group mb-4 break-inside-avoid cursor-pointer overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02] transition-all duration-300 hover:border-amber-500/40 hover:shadow-lg hover:shadow-amber-500/[0.08] hover:-translate-y-1"
                            >
                                <div className="relative overflow-hidden">
                                    <img src={url} alt={`Placed student ${i + 1}`}
                                        className="w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                                    />
                                    {/* Hover overlay */}
                                    <div className="absolute inset-0 bg-amber-500/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <div className="w-10 h-10 rounded-full bg-black/60 backdrop-blur flex items-center justify-center">
                                            <FaUserGraduate className="text-amber-400" size={16} />
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* View all button */}
                    <div className="text-center">
                        <NavLink to="/placement">
                            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                                className="inline-flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-amber-500 to-orange-500 text-black font-bold rounded-xl text-sm shadow-lg shadow-amber-500/20 hover:shadow-amber-500/40 transition-all"
                            >
                                <MdWorkspacePremium size={18} /> View All Placement Records <FaArrowRight size={12} />
                            </motion.button>
                        </NavLink>
                    </div>
                </div>
            </section>

            {/* Lightbox */}
            {lightbox && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                    onClick={() => setLightbox(null)}
                >
                    <div className="relative max-h-[90vh] max-w-2xl w-full overflow-hidden rounded-2xl shadow-2xl"
                        onClick={e => e.stopPropagation()}
                    >
                        <img src={lightbox} alt="Placement" className="w-full h-auto object-contain" />
                        <button onClick={() => setLightbox(null)}
                            className="absolute top-3 right-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white text-lg font-bold hover:bg-black/80 transition-colors"
                        >✕</button>
                    </div>
                </div>
            )}

            {/* ════════════════════════════════════════════════
                TESTIMONIALS — tab switcher
            ════════════════════════════════════════════════ */}
            <section ref={testimonialsRef} className="w-full px-6 md:px-16 py-24 relative">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_50%,rgba(252,128,38,0.05)_0%,transparent_60%)] pointer-events-none" />
                <div className="max-w-7xl mx-auto relative">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={testimonialsInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6 }} className="text-center mb-14"
                    >
                        <div className="inline-flex items-center gap-2 bg-card/60 border border-border px-4 py-1.5 rounded-full mb-5">
                            <MdGroups className="text-primary-foreground" size={15} />
                            <span className="text-foreground text-xs font-bold tracking-widest uppercase">Student Reviews</span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-black text-foreground mb-4">
                            Trusted by <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary-foreground to-blue-300">15,000+</span> Students
                        </h2>
                        <p className="text-muted-foreground text-base max-w-xl mx-auto">
                            Real reviews from students who built real careers.
                        </p>
                    </motion.div>

                    {/* Tab selector */}
                    <div className="flex justify-center mb-10">
                        <div className="inline-flex bg-card border border-border rounded-xl p-1 gap-1">
                            {featured.map((_, i) => (
                                <button key={i} onClick={() => setActiveTab(i)}
                                    className={`w-8 h-8 rounded-lg text-sm font-bold transition-all ${
                                        activeTab === i
                                            ? 'bg-primary-foreground text-black'
                                            : 'text-muted-foreground hover:text-foreground hover:bg-card'
                                    }`}
                                >
                                    {i + 1}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Cards grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
                        {featured.map((t, i) => (
                            <motion.div key={t.id}
                                initial={{ opacity: 0, y: 20 }} animate={testimonialsInView ? { opacity: 1, y: 0 } : {}}
                                transition={{ duration: 0.4, delay: i * 0.07 }}
                                className={`bg-card border rounded-2xl p-6 flex flex-col gap-4 transition-all duration-300 ${
                                    activeTab === i
                                        ? 'border-primary-foreground/60 shadow-lg shadow-primary-foreground/10 scale-[1.02]'
                                        : 'border-border hover:border-primary-foreground/30'
                                }`}
                            >
                                <FaQuoteLeft className="text-primary-foreground/30" size={24} />
                                <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                                    {t.review.length > 160 ? t.review.slice(0, 160) + '…' : t.review}
                                </p>
                                <div className="flex gap-0.5 mb-1">
                                    {Array.from({ length: 5 }).map((_, s) => (
                                        <svg key={s} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" viewBox="0 0 20 20">
                                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                        </svg>
                                    ))}
                                </div>
                                <div className="flex items-center gap-3 pt-3 border-t border-border">
                                    <img src={t.image} alt={t.name} className="w-9 h-9 rounded-full object-cover border border-border" />
                                    <div>
                                        <p className="text-foreground font-bold text-sm">{t.name}</p>
                                        <p className="text-primary-foreground text-xs">{t.role}</p>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    <div className="text-center">
                        <NavLink to="/testimonials">
                            <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                                className="inline-flex items-center gap-2 px-8 py-3 bg-card border border-border text-foreground font-semibold rounded-xl hover:border-primary-foreground/40 transition-all"
                            >
                                Read All 34 Reviews <FaArrowRight size={12} />
                            </motion.button>
                        </NavLink>
                    </div>
                </div>
            </section>

            {/* ════════════════════════════════════════════════
                CTA — Final call to action
            ════════════════════════════════════════════════ */}
            <section ref={ctaRef} className="w-full px-6 md:px-16 py-28 relative overflow-hidden">
                <div className="absolute inset-0 pointer-events-none">
                    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_50%,rgba(252,128,38,0.10)_0%,transparent_65%)]" />
                    <div className="absolute inset-0 opacity-[0.03]"
                        style={{ backgroundImage: 'linear-gradient(#fff 1px,transparent 1px),linear-gradient(90deg,#fff 1px,transparent 1px)', backgroundSize: '60px 60px' }} />
                </div>

                <div className="max-w-4xl mx-auto relative text-center">
                    <motion.div initial={{ opacity: 0, y: 30 }} animate={ctaInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.7 }}
                    >
                        <div className="inline-flex items-center gap-2 bg-primary-foreground/10 border border-primary-foreground/30 px-4 py-1.5 rounded-full mb-8">
                            <HiSparkles className="text-primary-foreground" size={14} />
                            <span className="text-primary-foreground text-xs font-bold tracking-widest uppercase">Start Your Journey</span>
                        </div>

                        <h2 className="text-5xl md:text-7xl font-black text-foreground leading-[1.05] mb-6">
                            Build Your<br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-foreground via-orange-300 to-primary-foreground">
                                Dream Tech Career
                            </span>
                        </h2>

                        <p className="text-muted-foreground text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
                            Join 15,000+ students who have transformed their careers through
                            EchoBrains' industry-driven training programs. Your future starts today.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-14">
                            <NavLink to="/contact">
                                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                                    className="flex items-center gap-2 px-10 py-4 bg-primary-foreground text-black font-bold rounded-xl text-base shadow-lg shadow-primary-foreground/20 hover:shadow-primary-foreground/40 transition-all"
                                >
                                    <IoRocketSharp size={18} /> Enroll Today
                                </motion.button>
                            </NavLink>
                            <NavLink to="/faqs">
                                <motion.button whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                                    className="flex items-center gap-2 px-10 py-4 bg-card border border-border text-foreground font-bold rounded-xl text-base hover:border-primary-foreground/40 transition-all"
                                >
                                    Have Questions? <FaArrowRight size={13} />
                                </motion.button>
                            </NavLink>
                        </div>

                        {/* Trust badges */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
                            {[
                                { icon: '🎓', label: 'Industry Certificate' },
                                { icon: '💼', label: '3-Year Placement Support' },
                                { icon: '🧑‍💻', label: 'Live Industry Projects' },
                                { icon: '🤝', label: '200+ Hiring Partners' },
                            ].map((b, i) => (
                                <motion.div key={i}
                                    initial={{ opacity: 0, y: 15 }} animate={ctaInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                                    className="bg-card/50 border border-border rounded-xl p-4 flex flex-col items-center gap-2 hover:border-primary-foreground/30 transition-colors"
                                >
                                    <span className="text-2xl">{b.icon}</span>
                                    <p className="text-foreground text-xs font-semibold text-center">{b.label}</p>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
