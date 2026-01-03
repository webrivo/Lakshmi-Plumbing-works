import React, { useState, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
    Wrench, 
    Droplets, 
    ShieldCheck, 
    Phone, 
    Menu, 
    X, 
    ChevronRight, 
    Star, 
    Clock, 
    Award, 
    MapPin, 
    ArrowRight,
    CheckCircle2,
    Construction
} from 'lucide-react';

// --- Data ---
const IMAGES = [
    "https://lh3.googleusercontent.com/p/AF1QipNRBTXlT1VpuyY46JwxOEukuYtZ-2GWeCZP628=s1360-w1360-h1020-rw",
    "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSyUGDkLgFdrYLTKQ5QaiKft79tWMXp4iybro2FceSFdTb6RSsegpy5-4RxdXkihRHCLt6wRJ_RxyeBt4JrAvlWKzFLfoJNWNQAWI6fLr8NxEXioZhyVUTQ6SrPpwjPyXTm4JissyKfc61-w=s1360-w1360-h1020-rw",
    "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSyr4KcEcokOaeL8pBCF9A76Rmn5YF4M3T7nCoMlrudgemR1O1lnGecl3J1ydWsqI0xHeVGDilGq7rafFuXJf5g0YzdZQpUJoj3owpFvBQUdft-4tTgmOnl_pl-8JBOf6PbgL67SWL1iBS8=s1360-w1360-h1020-rw",
    "https://lh3.googleusercontent.com/p/AF1QipMVZnNiJiUtyRzicW3qG1-jFKKno5zBPJOHDEQ=s1360-w1360-h1020-rw",
    "https://lh3.googleusercontent.com/p/AF1QipMhmLcdJmiaKa7URSg7H9KMDZk-wqoeu2mjQ9U=s1360-w1360-h1020-rw",
    "https://lh3.googleusercontent.com/p/AF1QipMQQbAw-RYaVzWQX-h7IbjARyJW18ybsxtikno=s1360-w1360-h1020-rw",
    "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSx9-RHP7TYP5OpLJU4CuMlgeaRFd3oOFnzggpDWb05za2sW-LUQymiJf4Duu44ltXGdG-I2m7LKGsXIDNEPto4PW0lwswrSNF3ZhhdOu3OXKR7ivqWjmcwM-2yDJMQKvc6Akeh7IMghvP85=s1360-w1360-h1020-rw",
    "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSy_x5fwVkWJyRntl1BCvODOUvYNmiqYx3iRvQv1W96trJb-BSnuM40GffB_9FZYAenDyc6XpjjEWtD90Pr8jeK3U22VoaSGBqDDJDk8WPkwWm9lT3nmRUe3OXosElHTZw-mKsljmXXordvq=s1360-w1360-h1020-rw",
    "https://lh3.googleusercontent.com/p/AF1QipNINeLfPGkLZWh1D79s5vPHoczE0WFiKRfgVKk=s1360-w1360-h1020-rw"
];

// --- Components ---

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', href: '#home' },
        { name: 'Services', href: '#services' },
        { name: 'Projects', href: '#projects' },
        { name: 'About', href: '#reviews' },
        { name: 'Contact', href: '#contact' },
    ];

    const scrollToSection = (e, href) => {
        e.preventDefault();
        const element = document.querySelector(href);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
            setIsMobileMenuOpen(false);
        }
    };

    return (
        <motion.nav 
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={`fixed w-full z-50 transition-all duration-300 ${isScrolled ? 'bg-dark/90 backdrop-blur-lg border-b border-white/10 py-3 shadow-lg' : 'bg-transparent py-6'}`}
        >
            <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
                <a href="#home" onClick={(e) => scrollToSection(e, '#home')} className="flex items-center gap-2 group">
                    <div className="bg-gradient-to-tr from-primary to-secondary p-2.5 rounded-xl group-hover:rotate-12 transition-transform duration-300 shadow-lg shadow-primary/20">
                        <Wrench className="text-white w-5 h-5" />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-xl font-extrabold tracking-tight text-white leading-none font-sans">Lakshmi</span>
                        <span className="text-[0.65rem] text-primary font-bold tracking-[0.2em] uppercase mt-0.5">Plumbing Works</span>
                    </div>
                </a>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a 
                            key={link.name} 
                            href={link.href} 
                            onClick={(e) => scrollToSection(e, link.href)}
                            className="text-sm font-medium text-slate-300 hover:text-white transition-colors relative group"
                        >
                            {link.name}
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-secondary transition-all group-hover:w-full opacity-0 group-hover:opacity-100"></span>
                        </a>
                    ))}
                    <motion.button 
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-white text-dark px-5 py-2.5 rounded-full font-bold text-sm hover:bg-slate-100 transition-colors flex items-center gap-2 shadow-lg shadow-white/10"
                        onClick={(e) => scrollToSection(e, '#contact')}
                    >
                        <Phone size={16} className="fill-current" />
                        <span>Book Now</span>
                    </motion.button>
                </div>

                {/* Mobile Menu Button */}
                <button 
                    className="md:hidden text-white p-2"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Nav */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-dark/95 backdrop-blur-xl border-b border-white/10 overflow-hidden"
                    >
                        <div className="container mx-auto px-6 py-4 flex flex-col gap-2">
                            {navLinks.map((link) => (
                                <a 
                                    key={link.name} 
                                    href={link.href}
                                    onClick={(e) => scrollToSection(e, link.href)}
                                    className="text-slate-300 hover:text-white hover:bg-white/5 px-4 py-3 rounded-lg transition-all"
                                >
                                    {link.name}
                                </a>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

const HeroSlider = () => {
    const [currentImage, setCurrentImage] = useState(0);

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentImage((prev) => (prev + 1) % 4); // Rotate through first 4 images for hero
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="absolute inset-0 w-full h-full overflow-hidden z-0">
            <AnimatePresence mode='wait'>
                <motion.div
                    key={currentImage}
                    initial={{ scale: 1.1, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.5 }}
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: `url(${IMAGES[currentImage]})` }}
                />
            </AnimatePresence>
            <div className="absolute inset-0 bg-gradient-to-r from-dark/90 via-dark/70 to-dark/40 z-10"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-dark via-transparent to-transparent z-10"></div>
        </div>
    );
};

const Hero = () => {
    const scrollTo = (id) => {
        document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
            <HeroSlider />
            
            <div className="container mx-auto px-4 md:px-6 relative z-20 grid lg:grid-cols-2 gap-12 items-center h-full mt-10 sm:mt-0">
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                >
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3 }}
                        className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-primary/20 border border-primary/30 text-primary text-sm font-semibold mb-6 backdrop-blur-sm"
                    >
                        <Award size={16} />
                        <span>Professional & Certified Contractors</span>
                    </motion.div>
                    
                    <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white mb-6 leading-[1.1] tracking-tight">
                        Precision <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-teal-200 to-white">Engineering</span> <br/>
                        For Your Plumbing Needs.
                    </h1>
                    
                    <p className="text-slate-300 text-lg md:text-xl mb-10 max-w-lg leading-relaxed font-light">
                        From large-scale construction piping to residential maintenance. 
                        We deliver robust, leak-proof solutions built to last generations.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4 sm:gap-5">
                        <motion.button 
                            whileHover={{ scale: 1.02 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => scrollTo('#contact')}
                            className="bg-primary hover:bg-teal-500 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl shadow-primary/25 flex items-center justify-center gap-2 transition-all cursor-pointer"
                        >
                            Get A Quote
                            <ArrowRight size={20} />
                        </motion.button>
                        <motion.button 
                            whileHover={{ scale: 1.02, backgroundColor: "rgba(255,255,255,0.05)" }}
                            whileTap={{ scale: 0.98 }}
                            className="bg-white/5 backdrop-blur-sm border border-white/10 text-white px-8 py-4 rounded-xl font-semibold text-lg flex items-center justify-center gap-2 transition-all hover:border-white/30 cursor-pointer"
                            onClick={() => scrollTo('#projects')}
                        >
                            View Our Work
                        </motion.button>
                    </div>

                    <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-3 gap-8">
                        <div>
                            <h4 className="text-2xl md:text-3xl font-bold text-white mb-1">15+</h4>
                            <p className="text-slate-400 text-xs md:text-sm">Years of Trust</p>
                        </div>
                        <div>
                            <h4 className="text-2xl md:text-3xl font-bold text-white mb-1">24/7</h4>
                            <p className="text-slate-400 text-xs md:text-sm">Support</p>
                        </div>
                        <div>
                            <h4 className="text-2xl md:text-3xl font-bold text-white mb-1">500+</h4>
                            <p className="text-slate-400 text-xs md:text-sm">Projects Done</p>
                        </div>
                    </div>
                </motion.div>

                <div className="hidden lg:block relative h-[600px] w-full">
                    {/* Floating Cards showcasing services or highlights */}
                    <motion.div 
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="absolute top-10 right-10 w-72 bg-dark/40 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-2xl z-20"
                    >
                        <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-700 rounded-lg flex items-center justify-center mb-4 text-white">
                            <CheckCircle2 />
                        </div>
                        <h3 className="text-white font-bold text-lg mb-2">Quality Assured</h3>
                        <p className="text-slate-300 text-sm">Every pipe fitting and joint is double-checked for zero-leak guarantee.</p>
                    </motion.div>

                    <motion.div 
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.7 }}
                        className="absolute bottom-32 -left-10 w-72 bg-dark/40 backdrop-blur-xl border border-white/10 p-6 rounded-2xl shadow-2xl z-30"
                    >
                         <div className="w-12 h-12 bg-gradient-to-br from-secondary to-orange-700 rounded-lg flex items-center justify-center mb-4 text-white">
                            <Construction />
                        </div>
                        <h3 className="text-white font-bold text-lg mb-2">Construction Ready</h3>
                        <p className="text-slate-300 text-sm">Equipped for new building projects, renovations, and large scale installs.</p>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

const ServiceCard: React.FC<{ icon: any; title: string; description: string; delay: number }> = ({ icon: Icon, title, description, delay }) => {
    return (
        <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            whileHover={{ y: -5 }}
            className="group relative bg-card p-1 rounded-2xl h-full"
        >
            <div className="absolute inset-0 bg-gradient-to-b from-white/10 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            <div className="bg-dark/50 backdrop-blur-sm h-full p-4 md:p-8 rounded-xl border border-white/5 relative z-10 transition-colors group-hover:bg-dark/80 group-hover:border-primary/30 flex flex-col justify-between">
                <div>
                    <div className="w-10 h-10 md:w-14 md:h-14 bg-card/50 rounded-xl flex items-center justify-center mb-4 md:mb-6 text-primary group-hover:text-white group-hover:bg-primary transition-all duration-300 shadow-inner group-hover:shadow-lg group-hover:shadow-primary/25">
                        <Icon className="w-5 h-5 md:w-7 md:h-7" />
                    </div>
                    
                    <h3 className="text-sm md:text-xl font-bold text-white mb-2 md:mb-3 leading-tight">{title}</h3>
                    <p className="text-slate-400 text-xs md:text-sm leading-relaxed mb-4 md:mb-6 group-hover:text-slate-300 transition-colors line-clamp-3 md:line-clamp-none">{description}</p>
                </div>
                
                <div className="flex items-center text-primary text-[10px] md:text-sm font-bold tracking-wide uppercase group-hover:gap-3 transition-all">
                    <span>Details</span>
                    <ChevronRight size={14} className="ml-1" />
                </div>
            </div>
        </motion.div>
    );
};

const Services = () => {
    const services = [
        {
            icon: Droplets,
            title: "Leak Detection & Repair",
            description: "Advanced diagnostic tools to pinpoint leaks in walls or underground without destruction."
        },
        {
            icon: Construction,
            title: "New Construction",
            description: "Complete plumbing system design and installation for new homes and commercial buildings."
        },
        {
            icon: Wrench,
            title: "Maintenance & Fixes",
            description: "Routine maintenance, tap repairs, valve replacements, and system upgrades."
        },
        {
            icon: ShieldCheck,
            title: "Drainage Systems",
            description: "Installation and cleaning of sewage and drainage pipes ensuring smooth flow."
        }
    ];

    return (
        <section id="services" className="py-16 md:py-24 bg-dark relative z-10">
            {/* Background elements */}
            <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-primary/5 rounded-full blur-[100px] pointer-events-none"></div>
            
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-10 md:mb-16 gap-6">
                    <div className="max-w-2xl">
                        <motion.span 
                            initial={{ opacity: 0 }}
                            whileInView={{ opacity: 1 }}
                            className="text-secondary font-bold tracking-widest uppercase text-xs mb-2 block"
                        >
                            What We Do
                        </motion.span>
                        <motion.h2 
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            className="text-3xl md:text-5xl font-bold text-white"
                        >
                            Comprehensive Plumbing <br/> <span className="text-slate-500">Services</span>
                        </motion.h2>
                    </div>
                    <motion.button 
                        whileHover={{ x: 5 }}
                        className="hidden md:flex items-center gap-2 text-white font-semibold border-b border-secondary pb-1 cursor-pointer"
                        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    >
                        View All Services <ArrowRight size={16} />
                    </motion.button>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-6">
                    {services.map((service, index) => (
                        <ServiceCard key={index} {...service} delay={index * 0.1} />
                    ))}
                </div>
            </div>
        </section>
    );
};

const ProjectsGallery = () => {
    // Using images starting from index 2 for the gallery to avoid too much repetition from hero
    const galleryImages = IMAGES.slice(1, 7); 

    return (
        <section id="projects" className="py-16 md:py-24 bg-[#09090b] relative overflow-hidden">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-10 md:mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Our Recent Works</h2>
                    <p className="text-slate-400 max-w-xl mx-auto text-sm md:text-base">
                        Take a look at our on-site execution. From complex piping networks to finishing touches.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-6 auto-rows-[180px] md:auto-rows-[300px]">
                    {galleryImages.map((src, i) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            whileHover={{ scale: 1.03, zIndex: 10 }}
                            className={`relative rounded-2xl overflow-hidden cursor-pointer group shadow-xl border border-white/5 ${i === 0 || i === 3 ? 'md:col-span-2' : ''}`}
                        >
                            <img src={src} alt={`Project ${i}`} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                            <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity"></div>
                            <div className="absolute bottom-0 left-0 p-4 md:p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                                <span className="text-secondary text-[10px] md:text-xs font-bold tracking-wider uppercase mb-1 block">Project</span>
                                <h3 className="text-white text-sm md:text-xl font-bold leading-tight">Site Execution #{i + 101}</h3>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Reviews = () => {
    return (
        <section id="reviews" className="py-16 md:py-24 bg-dark relative">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
            <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-10 md:gap-16 items-center relative z-10">
                <div>
                    <span className="text-primary font-bold uppercase tracking-wider text-xs">Testimonials</span>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mt-3 mb-6">Trusted by the Community</h2>
                    <p className="text-slate-400 mb-10 text-lg leading-relaxed">
                        We take pride in our workmanship and customer service. Here is what our clients have to say about their experience with Lakshmi Plumbing Works.
                    </p>
                    
                    <div className="flex items-center gap-4 bg-white/5 w-fit p-4 rounded-2xl border border-white/5 backdrop-blur-sm">
                        <div className="flex -space-x-4">
                            {[1,2,3].map(i => (
                                <div key={i} className="w-12 h-12 rounded-full border-2 border-dark bg-white/10 overflow-hidden">
                                     <img src={`https://i.pravatar.cc/100?img=${i + 20}`} alt="client" />
                                </div>
                            ))}
                            <div className="w-12 h-12 rounded-full border-2 border-dark bg-primary flex items-center justify-center text-white font-bold text-sm">
                                +500
                            </div>
                        </div>
                        <div className="border-l border-white/10 pl-4">
                            <div className="flex text-yellow-500 mb-1">
                                {[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                            </div>
                            <p className="text-white font-bold text-sm">4.9/5 Rating</p>
                        </div>
                    </div>
                </div>
                
                <div className="space-y-6">
                    {[
                        {
                            name: "Arjun Mehta",
                            role: "Building Contractor",
                            text: "Lakshmi Plumbing Works handles all our construction site plumbing. Their team is efficient, knowledgeable, and always on time."
                        },
                        {
                            name: "Priya Sharma",
                            role: "Homeowner",
                            text: "Fixed a major leakage issue in my apartment that others couldn't diagnose. Very professional and clean work."
                        }
                    ].map((review, i) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.2 }}
                            className="bg-card p-6 md:p-8 rounded-2xl border border-white/5 relative"
                        >
                            <div className="text-secondary mb-4">
                                <Award size={24} />
                            </div>
                            <p className="text-slate-300 italic mb-6 text-base md:text-lg">"{review.text}"</p>
                            <div>
                                <h4 className="text-white font-bold">{review.name}</h4>
                                <p className="text-slate-500 text-sm">{review.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const Contact = () => {
    return (
        <section id="contact" className="py-16 md:py-24 relative overflow-hidden bg-gradient-to-b from-dark to-black">
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[500px] bg-primary/10 blur-[120px] rounded-full pointer-events-none"></div>
            
            <div className="container mx-auto px-4 md:px-6 relative z-10">
                <div className="text-center mb-10 md:mb-16">
                     <span className="text-primary font-bold tracking-widest uppercase text-xs mb-2 block">Contact Us</span>
                    <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">We are here to help</h2>
                    <p className="text-slate-400 max-w-xl mx-auto text-sm md:text-lg">
                        Reach out to us for any plumbing requirements or emergency repairs.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-2 gap-3 md:gap-6 max-w-4xl mx-auto">
                    <motion.div 
                        whileHover={{ y: -5 }}
                        className="bg-card border border-white/5 p-4 md:p-8 rounded-3xl flex flex-col items-center text-center relative overflow-hidden group h-full justify-center"
                    >
                         <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="w-10 h-10 md:w-16 md:h-16 bg-card/50 rounded-2xl flex items-center justify-center text-primary mb-4 md:mb-6 relative z-10 shadow-inner">
                            <Phone className="w-5 h-5 md:w-8 md:h-8" />
                        </div>
                        <h3 className="text-sm md:text-2xl font-bold text-white mb-1 md:mb-2 relative z-10">Call Us</h3>
                        <p className="text-slate-400 text-xs md:text-base mb-2 md:mb-6 relative z-10">Mon-Sat 8am-8pm</p>
                        <a href="tel:9972019812" className="text-xs md:text-3xl font-bold text-white hover:text-primary transition-colors relative z-10 break-all">
                            99720 19812
                        </a>
                    </motion.div>

                    <motion.div 
                        whileHover={{ y: -5 }}
                        className="bg-card border border-white/5 p-4 md:p-8 rounded-3xl flex flex-col items-center text-center relative overflow-hidden group h-full justify-center"
                    >
                        <div className="absolute inset-0 bg-gradient-to-br from-secondary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div className="w-10 h-10 md:w-16 md:h-16 bg-card/50 rounded-2xl flex items-center justify-center text-secondary mb-4 md:mb-6 relative z-10 shadow-inner">
                            <MapPin className="w-5 h-5 md:w-8 md:h-8" />
                        </div>
                        <h3 className="text-sm md:text-2xl font-bold text-white mb-1 md:mb-2 relative z-10">Visit Office</h3>
                        <p className="text-slate-400 text-xs md:text-base mb-2 md:mb-6 relative z-10">Our HQ</p>
                        <div className="text-[10px] md:text-lg text-white font-medium max-w-xs relative z-10 leading-tight">
                            3rd Cross Rd, Rajendra Nagar, Koramangala, Bengaluru
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

const Footer = () => {
    return (
        <footer className="bg-dark border-t border-white/5 pt-16 md:pt-20 pb-10">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid md:grid-cols-4 gap-8 md:gap-12 mb-12 md:mb-16">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2 mb-6">
                            <div className="bg-gradient-to-tr from-primary to-teal-600 p-2 rounded-lg">
                                <Wrench className="text-white w-5 h-5" />
                            </div>
                            <span className="text-xl md:text-2xl font-bold text-white tracking-tight">Lakshmi Plumbing</span>
                        </div>
                        <p className="text-slate-400 max-w-sm mb-6 leading-relaxed text-sm md:text-base">
                            Delivering excellence in plumbing and construction works. We build systems that flow perfectly and last a lifetime.
                        </p>
                    </div>
                    
                    <div>
                        <h4 className="text-white font-bold mb-6">Quick Links</h4>
                        <ul className="space-y-3">
                            {['Home', 'Services', 'Projects', 'Contact'].map((item) => (
                                <li key={item}>
                                    <a href={`#${item.toLowerCase()}`} className="text-slate-400 hover:text-primary transition-colors text-sm font-medium">{item}</a>
                                </li>
                            ))}
                        </ul>
                    </div>
                    
                    <div>
                        <h4 className="text-white font-bold mb-6">Contact</h4>
                        <ul className="space-y-3 text-slate-400 text-sm">
                            <li>3rd Cross Rd, Rajendra Nagar</li>
                            <li>Koramangala, Bengaluru, Karnataka 560047</li>
                            <li>99720 19812</li>
                            <li>info@lakshmiplumbing.com</li>
                        </ul>
                    </div>
                </div>
                
                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
                    <p>© 2024 Lakshmi Plumbing Works. All rights reserved.</p>
                    <p>Designed with precision.</p>
                </div>
            </div>
        </footer>
    );
};

const App = () => {
    return (
        <div className="min-h-screen bg-dark text-slate-200 font-sans selection:bg-primary selection:text-white">
            <Navbar />
            <main>
                <Hero />
                <Services />
                <ProjectsGallery />
                <Reviews />
                <Contact />
            </main>
            <Footer />
        </div>
    );
};

const root = createRoot(document.getElementById('root'));
root.render(<App />);