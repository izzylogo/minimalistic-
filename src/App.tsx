import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Plus, X, Twitter, Youtube, Instagram, Menu } from 'lucide-react';

// --- Components ---

const SectionLabel = ({ text }: { text: string }) => (
  <div className="w-full border-t border-black pt-2 mb-8 sm:mb-12">
    <div className="flex items-center gap-2">
      <div className="w-1.5 h-1.5 rounded-full bg-black" />
      <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-black">
        {text}
      </span>
    </div>
  </div>
);

const Nav = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent scrolling when menu is open
  React.useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => { document.body.style.overflow = 'unset'; };
  }, [isOpen]);

  return (
    <>
      <nav className="flex flex-col pt-6 sm:pt-10 pb-4 sm:pb-8 border-b border-transparent relative z-50">
        <div className="flex justify-between items-center w-full relative overflow-hidden">
          <motion.svg 
            viewBox="-10 10 630 95" 
            className="w-full h-auto block overflow-visible"
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
          >
            <text 
              x="-10" 
              y="105" 
              textLength="620" 
              lengthAdjust="spacing" 
              className="font-bold text-[135px] uppercase" 
              style={{ letterSpacing: '-0.06em' }}
              fill="currentColor"
            >
              MONOLIT©
            </text>
          </motion.svg>
          <button className="sm:hidden absolute right-0 top-1/2 -translate-y-1/2 p-2 bg-white/80 backdrop-blur-sm" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
        <div className="hidden sm:flex w-full mt-4 sm:mt-6 justify-between text-[10px] sm:text-xs font-bold uppercase tracking-widest">
          {['Index', 'Studio', 'Work', 'Contact', 'News'].map((item, i) => (
            <div key={item} className="overflow-hidden">
              <motion.a 
                href="#" 
                className="block hover:underline underline-offset-4"
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 + i * 0.1, ease: [0.33, 1, 0.68, 1] }}
              >
                {item}
              </motion.a>
            </div>
          ))}
        </div>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-white pt-32 px-4 sm:px-6 flex flex-col sm:hidden"
          >
            <div className="flex flex-col gap-8 text-2xl font-bold uppercase tracking-widest">
              {['Index', 'Studio', 'Work', 'Contact', 'News'].map((item, i) => (
                <motion.a 
                  key={item} 
                  href="#" 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 + 0.1 }}
                  onClick={() => setIsOpen(false)}
                  className="hover:opacity-70"
                >
                  {item}
                </motion.a>
              ))}
            </div>
            <div className="mt-auto pb-12 flex gap-6">
              <a href="#" className="hover:opacity-70"><Twitter size={24} strokeWidth={1.5} /></a>
              <a href="#" className="hover:opacity-70"><Youtube size={24} strokeWidth={1.5} /></a>
              <a href="#" className="hover:opacity-70"><Instagram size={24} strokeWidth={1.5} /></a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const Hero = () => {
  const [hoveredWord, setHoveredWord] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  const text = "Monolit is a design studio building clear, intentional visual systems for brands and creators. Centered on balance, hierarchy, and purpose. Recent projects include work for Kynetic, Parallaxx and Arcyn.";
  
  // We need to split the text and apply specific colors to certain words
  const words = text.split(" ").map((word) => {
    let colorClass = "text-black";
    let isHoverable = false;
    let cleanWord = word.replace(/[,.]/g, '');
    
    if (["Kynetic", "Parallaxx", "Arcyn"].includes(cleanWord)) {
      colorClass = "text-gray-400 hover:text-black transition-colors duration-300 cursor-pointer";
      isHoverable = true;
    }
    return { text: word, className: colorClass, isHoverable, cleanWord };
  });

  const images: Record<string, string> = {
    Kynetic: 'https://images.unsplash.com/photo-1556856425-366d6618905d?auto=format&fit=crop&q=80&w=600',
    Parallaxx: 'https://images.unsplash.com/photo-1618331835717-801e976710b2?auto=format&fit=crop&q=80&w=600',
    Arcyn: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=600',
  };

  return (
    <section 
      className="py-10 sm:py-12 md:py-20 relative"
      onMouseMove={handleMouseMove}
    >
      <motion.h2 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease: [0.33, 1, 0.68, 1] }}
        className="text-[28px] sm:text-[32px] md:text-[40px] leading-[1.15] font-semibold max-w-[1000px] tracking-tight flex flex-wrap gap-x-[0.25em] gap-y-[0.1em]"
      >
        {words.map((word, wordIndex) => (
          <span 
            key={wordIndex} 
            className={`inline-block ${word.className}`}
            onMouseEnter={() => word.isHoverable && setHoveredWord(word.cleanWord)}
            onMouseLeave={() => word.isHoverable && setHoveredWord(null)}
          >
            {word.text}
          </span>
        ))}
      </motion.h2>

      <AnimatePresence>
        {hoveredWord && images[hoveredWord] && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed pointer-events-none z-50 overflow-hidden shadow-2xl"
            style={{
              left: mousePos.x,
              top: mousePos.y,
              x: "-50%",
              y: "-50%",
              width: "300px",
              height: "200px",
            }}
          >
            <img 
              src={images[hoveredWord]} 
              alt={hoveredWord} 
              className="w-full h-full object-cover"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

const ProjectGrid = () => {
  const projects = [
    {
      id: 1,
      title: 'Kynetic',
      tags: ['Brand Identity', 'Visual Systems', 'Digital Experience'],
      image: 'https://images.unsplash.com/photo-1556856425-366d6618905d?auto=format&fit=crop&q=80&w=1600',
      className: 'col-span-1',
    },
    {
      id: 2,
      title: 'Haloform Labs',
      tags: ['Visual Identity', 'Art Direction', 'Launch Website'],
      image: 'https://images.unsplash.com/photo-1618331835717-801e976710b2?auto=format&fit=crop&q=80&w=1600',
      className: 'col-span-1',
    },
    {
      id: 3,
      title: 'Varyon Climate',
      tags: ['Website Design', 'Design Systems', 'Framer Development'],
      image: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=1600',
      className: 'col-span-1 md:col-start-2',
    },
    {
      id: 4,
      title: 'Soreal Studio',
      tags: ['Brand Identity', 'Typography', 'Visual Language'],
      image: 'https://images.unsplash.com/photo-1486915309851-b0cc1f8a0084?auto=format&fit=crop&q=80&w=1600',
      className: 'col-span-1 md:col-start-1',
    },
  ];

  return (
    <motion.section 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
      className="py-10 sm:py-12 md:py-20"
    >
      <SectionLabel text="Selected Work / 2025" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {projects.map((project, index) => (
          <motion.div 
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7, delay: index * 0.1, ease: "easeOut" }}
            className={`group cursor-pointer ${project.className}`}
          >
            <div className="overflow-hidden bg-gray-100 aspect-[4/3] mb-4">
              <motion.img 
                whileHover={{ scale: 1.04 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                src={project.image} 
                alt={project.title}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
              />
            </div>
            <h3 className="text-lg font-semibold mb-2">{project.title}</h3>
            <div className="flex flex-wrap gap-2">
              {project.tags.map(tag => (
                <span key={tag} className="text-[10px] sm:text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-sm">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
      <div className="flex justify-end mt-12">
        <a href="#" className="flex items-center gap-2 text-sm font-medium hover:opacity-70 transition-opacity">
          <div className="border border-black p-0.5">
            <ArrowUpRight size={14} strokeWidth={2} />
          </div>
          Explore More
        </a>
      </div>
    </motion.section>
  );
};

const Partners = () => {
  const [hoveredPartner, setHoveredPartner] = useState<string | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  const partners = [
    "Haloform Labs,", "Orvian,", "Arcyn,", "Burberry,", "Varyon Climate,", 
    "Givenchy,", "Kynetic,", "Soreal Studio,", "Parallaxx,", "Montblanc,"
  ];

  const partnerImages: Record<string, string> = {
    "Haloform Labs,": "https://images.unsplash.com/photo-1618331835717-801e976710b2?auto=format&fit=crop&q=80&w=600",
    "Orvian,": "https://images.unsplash.com/photo-1556856425-366d6618905d?auto=format&fit=crop&q=80&w=600",
    "Arcyn,": "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&q=80&w=600",
    "Burberry,": "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=600",
    "Varyon Climate,": "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=600",
    "Givenchy,": "https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=600",
    "Kynetic,": "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=600",
    "Soreal Studio,": "https://images.unsplash.com/photo-1558655146-d09347e92766?auto=format&fit=crop&q=80&w=600",
    "Parallaxx,": "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=600",
    "Montblanc,": "https://images.unsplash.com/photo-1507149833265-60c372daea22?auto=format&fit=crop&q=80&w=600"
  };

  return (
    <motion.section 
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
      className="py-10 sm:py-12 md:py-20 relative"
    >
      <SectionLabel text="Partners" />
      <div className="w-full md:w-[60%]">
        <p className="text-2xl sm:text-[32px] md:text-[40px] leading-tight text-gray-500 font-semibold flex flex-wrap gap-x-[0.25em] gap-y-[0.1em]">
          {partners.map((partner, index) => (
            <motion.span
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: index * 0.05, ease: "easeOut" }}
              className="inline-block cursor-pointer hover:text-black transition-colors duration-300"
              onMouseEnter={() => setHoveredPartner(partner)}
              onMouseLeave={() => setHoveredPartner(null)}
            >
              {partner}
            </motion.span>
          ))}
        </p>
      </div>

      <AnimatePresence>
        {hoveredPartner && partnerImages[hoveredPartner] && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="fixed pointer-events-none z-50 overflow-hidden shadow-2xl"
            style={{
              left: mousePos.x,
              top: mousePos.y,
              x: "-50%",
              y: "-50%",
              width: "300px",
              height: "200px",
              borderRadius: "8px"
            }}
          >
            <img src={partnerImages[hoveredPartner]} alt={hoveredPartner} className="w-full h-full object-cover" />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
};

const Services = () => {
  const [openItem, setOpenItem] = useState<number | null>(null);
  const [hoveredService, setHoveredService] = useState<number | null>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    setMousePosition({ x: e.clientX, y: e.clientY });
  };

  const services = [
    {
      id: 1,
      num: '01',
      title: 'Brand Identity',
      desc: 'Brand identity at Monolit focuses on clarity, consistency, and lasting relevance. We craft visual systems that reflect purpose and personality while staying flexible across platforms and touchpoints.',
      list: ['Visual identity systems', 'Typography selection', 'Color and material palettes', 'Logo refinement', 'Brand guidelines', 'Asset direction'],
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=800'
    },
    { 
      id: 2, 
      num: '02', 
      title: 'Website Design',
      desc: 'We design websites that are both beautiful and functional, focusing on user experience and performance.',
      list: ['UX/UI Design', 'Wireframing', 'Prototyping', 'Interaction Design'],
      image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800'
    },
    { 
      id: 3, 
      num: '03', 
      title: 'Digital Systems',
      desc: 'Scalable design systems that empower teams to build consistent digital products faster.',
      list: ['Component Libraries', 'Design Tokens', 'Documentation', 'Governance'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800'
    },
    { 
      id: 4, 
      num: '04', 
      title: 'Development',
      desc: 'Robust front-end and back-end development to bring digital experiences to life.',
      list: ['React & Next.js', 'Creative Coding', 'CMS Integration', 'Performance Optimization'],
      image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800'
    },
    { 
      id: 5, 
      num: '05', 
      title: 'Ongoing Support',
      desc: 'Continuous improvement and maintenance to ensure your digital products evolve with your business.',
      list: ['Technical Audits', 'Feature Enhancements', 'Security Updates', 'Analytics Review'],
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=800'
    },
  ];

  return (
    <motion.section 
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
      className="py-10 sm:py-12 md:py-20 relative"
    >
      <AnimatePresence>
        {hoveredService !== null && hoveredService !== openItem && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.2 }}
            className="fixed pointer-events-none z-50 overflow-hidden bg-gray-100 aspect-[4/3] w-64 md:w-80 shadow-2xl"
            style={{
              left: mousePosition.x,
              top: mousePosition.y,
              x: "-50%",
              y: "-50%",
            }}
          >
            <img
              src={services.find(s => s.id === hoveredService)?.image}
              alt=""
              className="w-full h-full object-cover"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <SectionLabel text="Services" />
      <div className="flex flex-col">
        {services.map((service, index) => (
          <motion.div 
            key={service.id} 
            onMouseEnter={() => setHoveredService(service.id)}
            onMouseLeave={() => setHoveredService(null)}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
            className="border-b border-gray-200 first:border-t"
          >
            <button 
              onClick={() => setOpenItem(openItem === service.id ? null : service.id)}
              className="w-full py-6 sm:py-8 flex items-start justify-between group"
            >
              <div className="flex w-full items-center">
                <div className="w-1/2 md:w-1/3 text-left">
                  <span className="text-2xl sm:text-3xl font-medium text-gray-400">{service.num}</span>
                </div>
                <div className="w-1/2 md:w-2/3 text-left">
                  <span className="text-2xl sm:text-3xl font-semibold tracking-tight">{service.title}</span>
                </div>
              </div>
              <motion.div
                animate={{ rotate: openItem === service.id ? 45 : 0 }}
                transition={{ duration: 0.3 }}
                className="shrink-0 ml-4"
              >
                <Plus size={28} strokeWidth={1.5} />
              </motion.div>
            </button>
            
            <AnimatePresence>
              {openItem === service.id && service.desc && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                  className="overflow-hidden"
                >
                  <div className="pb-8 sm:pb-10 flex flex-col md:flex-row w-full gap-8 md:gap-0">
                    <div className="w-full md:w-1/3 md:pr-12">
                      <div className="aspect-[4/3] bg-gray-100 overflow-hidden">
                        <img src={service.image} alt={service.title} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500 hover:scale-105" />
                      </div>
                    </div>
                    <div className="w-full md:w-2/3 flex flex-col">
                      <p className="text-sm sm:text-base text-gray-600 leading-relaxed mb-6 sm:mb-8 max-w-md">
                        {service.desc}
                      </p>
                      <div className="flex flex-col items-start gap-2">
                        {service.list?.map((item, i) => (
                          <span key={i} className="text-sm font-medium bg-gray-100 px-2 py-1">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

const Approach = () => {
  const steps = [
    {
      num: '01',
      title: 'Research',
      desc: 'Every project starts with understanding. We study the brand, audience, and context to define direction, priorities, and long term intent before design begins.',
      svg: (
        <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" stroke="black" strokeWidth="0.5">
          <circle cx="50" cy="50" r="48" />
          <line x1="50" y1="2" x2="50" y2="98" />
          <line x1="2" y1="50" x2="98" y2="50" />
          <ellipse cx="50" cy="50" rx="48" ry="24" />
          <ellipse cx="50" cy="50" rx="24" ry="48" />
        </svg>
      )
    },
    {
      num: '02',
      title: 'Design',
      desc: 'Ideas take shape through exploration and refinement. We test directions, focus on structure and typography, and shape systems that feel clear and intentional.',
      svg: (
        <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" stroke="black" strokeWidth="0.5">
          <circle cx="50" cy="50" r="48" />
          <circle cx="50" cy="26" r="24" />
          <circle cx="70.78" cy="38" r="24" />
          <circle cx="70.78" cy="62" r="24" />
          <circle cx="50" cy="74" r="24" />
          <circle cx="29.22" cy="62" r="24" />
          <circle cx="29.22" cy="38" r="24" />
        </svg>
      )
    },
    {
      num: '03',
      title: 'Development',
      desc: 'Designs are implemented across platforms. The final output performs smoothly, stays consistent, and delivers clarity in real world use across screens and environments.',
      svg: (
        <svg viewBox="0 0 100 100" className="w-full h-full" fill="none" stroke="black" strokeWidth="0.5">
          <circle cx="50" cy="50" r="48" />
          <line x1="50" y1="2" x2="50" y2="98" />
          <line x1="2" y1="50" x2="98" y2="50" />
          <polygon points="50,16 84,50 50,84 16,50" />
        </svg>
      )
    }
  ];

  return (
    <motion.section 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
      className="py-10 sm:py-12 md:py-20"
    >
      <SectionLabel text="Approach" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
        {steps.map((step, index) => (
          <motion.div 
            key={step.num}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="flex flex-col"
          >
            <div className="w-[60%] sm:w-1/2 md:w-full max-w-[240px] md:max-w-none aspect-square mb-6 md:mb-8 p-4">
              {step.svg}
            </div>
            <span className="text-xs font-bold text-gray-400 mb-2">{step.num}</span>
            <h3 className="text-xl sm:text-2xl font-semibold tracking-tight mb-3 md:mb-4">{step.title}</h3>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              {step.desc}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
};

const Insights = () => {
  return (
    <motion.section 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
      className="py-10 sm:py-12 md:py-20"
    >
      <SectionLabel text="Insights" />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-col cursor-pointer group"
        >
          <div className="w-full aspect-[4/3] bg-gray-100 mb-6 overflow-hidden">
            <motion.img 
              whileHover={{ scale: 1.04 }}
              transition={{ duration: 0.4 }}
              src="https://images.unsplash.com/photo-1493663284031-b7e3aefcae8e?auto=format&fit=crop&q=80&w=1600" 
              alt="Leather sofa in red room"
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
            />
          </div>
          <h3 className="text-xl sm:text-2xl font-semibold mb-2 group-hover:underline underline-offset-4">Designing the Moment That Moves a Brand</h3>
          <p className="text-xs text-gray-500">(Design) • Nov 15, 2025</p>
        </motion.div>
        
        <div className="flex flex-col justify-between">
          <div className="space-y-12">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="cursor-pointer group"
            >
              <p className="text-xs font-bold text-gray-500 mb-2">(Design)</p>
              <h3 className="text-2xl sm:text-3xl font-semibold leading-tight group-hover:underline underline-offset-4">Designing the Moment That Moves a Brand</h3>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="cursor-pointer group"
            >
              <p className="text-xs font-bold text-gray-500 mb-2">(Design)</p>
              <h3 className="text-2xl sm:text-3xl font-semibold leading-tight group-hover:underline underline-offset-4">Typography - Where Form Guides Perception</h3>
            </motion.div>
          </div>
          
          <div className="mt-12 md:mt-0">
            <a href="#" className="flex items-center gap-2 text-sm font-medium hover:opacity-70 transition-opacity">
              <div className="border border-black p-0.5">
                <ArrowUpRight size={14} strokeWidth={2} />
              </div>
              See All Insights
            </a>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

const Footer = () => {
  return (
    <motion.footer 
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
      className="py-10 sm:py-12 md:py-20 border-t border-gray-200 mt-8 sm:mt-12 md:mt-0"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-8">
        <div className="flex flex-col justify-between">
          <div>
            <a href="mailto:hello@monolit.com" className="block text-2xl sm:text-3xl font-semibold tracking-tight mb-2 hover:opacity-70">
              hello@monolit.com
            </a>
            <a href="tel:3125552468" className="block text-3xl sm:text-5xl font-semibold text-gray-400 hover:opacity-70">
              (312) 555-2468
            </a>
          </div>
          
          <div className="flex items-center gap-6 mt-12 sm:mt-32">
            <a href="#" className="hover:opacity-70"><Twitter size={20} strokeWidth={1.5} /></a>
            <a href="#" className="hover:opacity-70"><Youtube size={20} strokeWidth={1.5} /></a>
            <a href="#" className="hover:opacity-70"><Instagram size={20} strokeWidth={1.5} /></a>
            <span className="text-xs font-bold ml-4">Built in Framer by Choyan</span>
          </div>
        </div>
        
        <div className="flex flex-col justify-between md:items-end">
          <div className="flex gap-16 sm:gap-32">
            <div className="flex flex-col gap-3 text-[10px] sm:text-xs font-bold uppercase tracking-widest">
              <a href="#" className="hover:underline underline-offset-4">Index</a>
              <a href="#" className="hover:underline underline-offset-4">Work</a>
              <a href="#" className="hover:underline underline-offset-4">Studio</a>
              <a href="#" className="hover:underline underline-offset-4">News</a>
              <a href="#" className="hover:underline underline-offset-4">Contact</a>
            </div>
            <div className="flex flex-col gap-3 text-[10px] sm:text-xs font-bold uppercase tracking-widest">
              <a href="#" className="hover:underline underline-offset-4">Terms</a>
              <a href="#" className="hover:underline underline-offset-4">Privacy</a>
              <a href="#" className="hover:underline underline-offset-4">404</a>
            </div>
          </div>
          
          <div className="mt-12 sm:mt-32 text-xs font-bold text-gray-500">
            All content © Monolit 2025
          </div>
        </div>
      </div>
    </motion.footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen bg-white text-black selection:bg-black selection:text-white">
      <div className="max-w-[1200px] mx-auto px-2 sm:px-4 md:px-6">
        <Nav />
        <div className="font-inter">
          <main>
            <Hero />
            <ProjectGrid />
            <Partners />
            <Services />
            <Approach />
            <Insights />
          </main>
          <Footer />
        </div>
      </div>
    </div>
  );
}
