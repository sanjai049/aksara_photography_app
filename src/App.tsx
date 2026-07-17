import { useState, useEffect } from 'react';
import { Phone, Mail, Instagram, MapPin, HeartHandshake, Aperture, Smile, Sparkles, Gem, PartyPopper, Camera, Heart, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { siteConfig } from './config';

const fadeUpVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
};

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <nav className="absolute top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-5 md:px-12 bg-dark-bg/50 backdrop-blur-md border-b border-white/5 transition-all">
        <div className="text-xs md:text-sm tracking-[0.2em] font-light uppercase">
          Official Website of <span className="font-medium text-accent">{siteConfig.brandName}</span> Photography
        </div>
        
        <div className="hidden lg:flex items-center space-x-8 text-xs tracking-widest font-light uppercase">
          {siteConfig.navLinks.map((link, idx) => {
            const id = link.toLowerCase().replace(/\s+/g, '-');
            return (
              <a
                key={idx}
                href={`#${id}`}
                onClick={(e) => {
                  e.preventDefault();
                  const el = document.getElementById(id);
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="hover:text-accent transition-colors"
              >
                {link}
              </a>
            );
          })}
        </div>

        <button 
          className="lg:hidden text-white/80 hover:text-white p-2 -mr-2"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-dark-bg pt-28 px-6 flex flex-col space-y-8 lg:hidden"
          >
            {siteConfig.navLinks.map((link, idx) => {
              const id = link.toLowerCase().replace(/\s+/g, '-');
              return (
                <a
                  key={idx}
                  href={`#${id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    setIsOpen(false);
                    const el = document.getElementById(id);
                    if (el) {
                      setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 300);
                    }
                  }}
                  className="text-2xl font-serif text-white/80 hover:text-accent transition-colors text-center"
                >
                  {link}
                </a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Hero() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % siteConfig.hero.bgImages.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col justify-center px-6 md:px-12 pt-20 overflow-hidden">
      <div className="absolute inset-0 z-0 bg-dark-bg">
        <AnimatePresence>
          <motion.img
            key={currentIndex}
            src={siteConfig.hero.bgImages[currentIndex]}
            alt="Hero Background"
            className="absolute inset-0 w-full h-full object-cover object-[50%_25%]"
            initial={{ opacity: 0, x: 50, scale: 1.05 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: -50, scale: 0.95 }}
            transition={{ duration: 1.2, ease: "easeInOut" }}
          />
        </AnimatePresence>
      </div>
      <div className="relative z-10 w-full max-w-7xl mx-auto flex flex-col items-start mt-40">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUpVariants}
        >
          <h1 className="font-serif text-7xl md:text-8xl lg:text-[10rem] leading-[0.9] font-bold text-white/60 mb-2 tracking-tight">
            {siteConfig.hero.heading1}
          </h1>
          <h1 className="font-serif text-7xl md:text-8xl lg:text-[10rem] leading-[0.9] font-bold text-white/60 mb-10 tracking-tight ml-8 md:ml-24 lg:ml-32">
            {siteConfig.hero.heading2}
          </h1>
          <p className="text-xs md:text-sm tracking-[0.3em] font-light text-white/80 uppercase ml-8 md:ml-24 lg:ml-32 border-l border-accent pl-5 py-1">
            {siteConfig.hero.subheading}
          </p>
        </motion.div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto mt-auto mb-10 flex flex-col lg:flex-row justify-end items-start lg:items-end gap-8 pt-20">
        <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
          <button 
            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-10 py-4 sm:py-3.5 bg-accent text-dark-bg text-xs font-semibold hover:bg-accent/90 transition-colors uppercase tracking-widest w-full sm:w-auto"
          >
            Book a Session
          </button>
          <button 
            onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-10 py-4 sm:py-3.5 border border-white/20 text-white text-xs font-semibold hover:bg-white/10 transition-colors uppercase tracking-widest backdrop-blur-sm w-full sm:w-auto"
          >
            View Gallery
          </button>
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section id="gallery" className="bg-dark-card py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariants}
          className="flex flex-col items-center mb-20 text-center"
        >
          <h2 className="font-serif text-5xl md:text-7xl mb-6 text-white tracking-tight">
            {siteConfig.gallery.title}
          </h2>
          <p className="text-sm font-light text-white/50 max-w-xl leading-relaxed">
            {siteConfig.gallery.subtitle}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[200px] md:auto-rows-[300px] grid-flow-dense">
          {siteConfig.gallery.images.map((img, idx) => {
            let spanClasses = "";
            if (idx === 0) spanClasses = "col-span-2 row-span-2";
            else if (idx === 3) spanClasses = "col-span-2";
            else if (idx === 5) spanClasses = "col-span-2";

            return (
              <motion.div
                key={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={{
                  hidden: { opacity: 0, scale: 0.95 },
                  visible: { opacity: 1, scale: 1, transition: { duration: 0.8, delay: idx * 0.1, ease: 'easeOut' } }
                }}
                className={`group relative overflow-hidden bg-dark-bg rounded-2xl ${spanClasses}`}
              >
                <img
                  src={img.url}
                  alt={img.caption}
                  className={`w-full h-full object-cover ${img.position || 'object-center'} transition-transform duration-1000 group-hover:scale-105`}
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-700"></div>
                <div className="absolute inset-0 p-6 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-t from-dark-bg/80 via-transparent to-transparent">
                  <p className="text-sm text-white font-medium tracking-widest uppercase translate-y-4 group-hover:translate-y-0 transition-transform duration-500">{img.caption}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about-us" className="relative min-h-[85vh] flex items-center px-6 md:px-12 py-32">
      <div className="absolute inset-0 z-0">
        <img
          src={siteConfig.about.bgImage}
          alt="Vintage camera and map"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-dark-bg/90 backdrop-blur-sm"></div>
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariants}
        >
          <img
            src="https://res.cloudinary.com/dauqpzvoh/image/upload/v1783265187/love_in_photography_b8ithu.jpg"
            alt="Love in photography"
            className="w-4/5 md:w-3/4 mx-auto max-h-[50vh] object-cover rounded-2xl grayscale opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700 shadow-2xl"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={{
            hidden: { opacity: 0, x: 30 },
            visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: 'easeOut', delay: 0.2 } }
          }}
          className="flex flex-col border-l border-white/10 pl-8 lg:pl-16 py-6"
        >
          <div className="inline-block px-5 py-2 bg-accent/5 text-accent text-xs tracking-widest uppercase mb-10 border border-accent/20 w-max">
            {siteConfig.about.label}
          </div>
          <div className="space-y-6 text-white/60 font-light leading-loose text-sm md:text-base">
            {siteConfig.about.paragraphs.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="our-services" className="bg-dark-bg py-24 md:py-32 px-6 md:px-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariants}
          className="flex flex-col items-center mb-20 text-center"
        >
          <div className="inline-block px-5 py-2 bg-accent/5 text-accent text-xs tracking-widest uppercase mb-6 border border-accent/20 w-max">
            {siteConfig.services.label}
          </div>
          <h2 className="font-serif text-5xl md:text-7xl mb-6 text-white tracking-tight">
            {siteConfig.services.heading}
          </h2>
          <p className="text-sm font-light text-white/50 max-w-2xl leading-relaxed">
            {siteConfig.services.subtext}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {siteConfig.services.items.map((item, idx) => {
            const Icon = item.icon === 'heart-handshake' ? HeartHandshake :
                         item.icon === 'aperture' ? Aperture :
                         item.icon === 'smile' ? Smile :
                         item.icon === 'sparkles' ? Sparkles :
                         item.icon === 'gem' ? Gem : PartyPopper;
            return (
              <motion.div
                key={idx}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={{
                  hidden: { opacity: 0, y: 40 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.8, delay: idx * 0.1, ease: 'easeOut' } }
                }}
                className="group bg-dark-card p-10 rounded-2xl border border-white/5 hover:border-accent/30 transition-all duration-500 flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 rounded-full bg-accent/10 text-accent flex items-center justify-center mb-6 group-hover:bg-accent group-hover:text-dark-bg transition-colors duration-500">
                  <Icon className="w-7 h-7" strokeWidth={1.5} />
                </div>
                <h3 className="font-serif text-2xl text-white mb-4">{item.title}</h3>
                <p className="text-sm font-light text-white/50 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`New Inquiry from ${formData.name}`);
    const body = encodeURIComponent(
      `Name: ${formData.name}\n` +
      `Email: ${formData.email}\n` +
      `Phone: ${formData.phone}\n\n` +
      `Message:\n${formData.message}`
    );
    window.location.href = `mailto:${siteConfig.footer.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="bg-dark-bg py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUpVariants}
          className="flex flex-col items-center mb-20 text-center"
        >
          <div className="inline-block px-5 py-2 bg-accent/5 text-accent text-xs tracking-widest uppercase mb-6 border border-accent/20 w-max">
            {siteConfig.contact.label}
          </div>
          <h2 className="font-serif text-5xl md:text-7xl mb-6 text-white tracking-tight">
            {siteConfig.contact.heading1} <span className="text-accent">{siteConfig.contact.heading2}</span>
          </h2>
          <p className="text-sm font-light text-white/50 max-w-2xl leading-relaxed">
            {siteConfig.contact.subtext}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0, x: -30 },
              visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: 'easeOut' } }
            }}
            className="flex flex-col space-y-10 lg:pl-16"
          >
            {siteConfig.contact.info.map((item, idx) => {
              const Icon = item.icon === 'phone' ? Phone :
                           item.icon === 'mail' ? Mail :
                           item.icon === 'instagram' ? Instagram : MapPin;
              return (
                <div key={idx} className="flex items-start gap-6">
                  <div className="w-14 h-14 rounded-2xl bg-accent/10 text-accent flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                  <div className="flex flex-col pt-1">
                    <span className="text-xs text-white/40 font-light tracking-widest uppercase mb-2">{item.label}</span>
                    <span className="text-white/80 font-medium mb-1">{item.value}</span>
                    {item.subtext && (
                      <span className="text-xs text-white/40 font-light">{item.subtext}</span>
                    )}
                  </div>
                </div>
              );
            })}
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={{
              hidden: { opacity: 0, x: 30 },
              visible: { opacity: 1, x: 0, transition: { duration: 0.8, ease: 'easeOut', delay: 0.2 } }
            }}
          >
            <div className="bg-dark-card p-8 md:p-12 rounded-2xl border border-white/5">
              <form onSubmit={handleSubmit} className="flex flex-col space-y-6">
                <div className="flex flex-col space-y-2">
                  <label className="text-xs text-white/60 font-light tracking-widest uppercase">Name</label>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full bg-dark-bg/50 border border-white/10 px-5 py-4 text-white/80 focus:outline-none focus:border-accent/50 transition-colors rounded-2xl" 
                    placeholder="Your name" 
                  />
                </div>
                <div className="flex flex-col space-y-2">
                  <label className="text-xs text-white/60 font-light tracking-widest uppercase">Email</label>
                  <input 
                    type="email" 
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full bg-dark-bg/50 border border-white/10 px-5 py-4 text-white/80 focus:outline-none focus:border-accent/50 transition-colors rounded-2xl" 
                    placeholder="Your email" 
                  />
                </div>
                <div className="flex flex-col space-y-2">
                  <label className="text-xs text-white/60 font-light tracking-widest uppercase">Phone No.</label>
                  <input 
                    type="tel" 
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-dark-bg/50 border border-white/10 px-5 py-4 text-white/80 focus:outline-none focus:border-accent/50 transition-colors rounded-2xl" 
                    placeholder="Your phone number" 
                  />
                </div>
                <div className="flex flex-col space-y-2">
                  <label className="text-xs text-white/60 font-light tracking-widest uppercase">Message</label>
                  <textarea 
                    rows={4} 
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    required
                    className="w-full bg-dark-bg/50 border border-white/10 px-5 py-4 text-white/80 focus:outline-none focus:border-accent/50 transition-colors resize-none rounded-2xl" 
                    placeholder="Tell us about your project..."
                  ></textarea>
                </div>
                <button type="submit" className="px-10 py-4 bg-accent text-dark-bg text-xs font-semibold hover:bg-accent/90 transition-colors uppercase tracking-widest w-full mt-4 rounded-2xl">
                  Send Message
                </button>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-black py-20 px-6 md:px-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-24">
        {/* Brand Section */}
        <div className="flex flex-col space-y-6">
          <div className="flex items-center gap-3 text-white">
            <Camera className="w-8 h-8 text-accent" />
            <span className="font-serif text-2xl tracking-wide">{siteConfig.footer.brandName}</span>
          </div>
          <p className="text-white/50 text-sm font-light leading-relaxed max-w-sm">
            {siteConfig.footer.tagline}
          </p>
        </div>
        
        {/* Quick Links */}
        <div className="flex flex-col space-y-6 md:justify-self-center">
          <h4 className="text-sm text-accent font-bold tracking-widest uppercase">Quick Links</h4>
          <ul className="flex flex-col space-y-2">
            {siteConfig.footer.quickLinks.map((link, idx) => (
              <li key={idx}>
                <a 
                  href={`#${link.id}`} 
                  onClick={(e) => {
                    e.preventDefault();
                    const el = document.getElementById(link.id);
                    if (el) {
                      el.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                  className="text-white/60 hover:text-accent transition-colors text-xs font-light uppercase tracking-widest"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div className="flex flex-col space-y-6">
          <h4 className="text-sm text-accent font-bold tracking-widest uppercase">Contact Us</h4>
          <ul className="flex flex-col space-y-4">
            <li className="flex items-center gap-3 text-white/60 hover:text-accent transition-colors">
              <Mail className="w-5 h-5 shrink-0" />
              <a href={`mailto:${siteConfig.footer.contact.email}`} className="text-sm font-light">
                {siteConfig.footer.contact.email}
              </a>
            </li>
            <li className="flex items-center gap-3 text-white/60 hover:text-accent transition-colors">
              <Phone className="w-5 h-5 shrink-0" />
              <a href={`tel:${siteConfig.footer.contact.phone.replace(/\s+/g, '')}`} className="text-sm font-light">
                {siteConfig.footer.contact.phone}
              </a>
            </li>
            <li className="flex items-center gap-3 text-white/60 hover:text-accent transition-colors">
              <Instagram className="w-5 h-5 shrink-0" />
              <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-sm font-light">
                {siteConfig.footer.contact.instagram}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-center text-xs text-white/40 font-light tracking-widest normal-case">
        <p className="flex items-center gap-2">
          &copy; {new Date().getFullYear()} {siteConfig.footer.brandName}. All rights reserved. 
          <span className="opacity-50">|</span> 
          <span>Crafted with</span> 
          <Heart className="w-3 h-3 text-accent fill-accent" /> 
        </p>
      </div>
    </footer>
  );
}

function WhatsAppButton() {
  return (
    <div className="fixed bottom-6 right-6 z-50 group">
      <div className="absolute inset-0 bg-[#25D366] rounded-full animate-ping opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
      <a
        href="https://web.whatsapp.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center p-4 bg-gradient-to-tr from-[#128C7E] to-[#25D366] text-white rounded-full shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:shadow-[0_6px_25px_rgba(37,211,102,0.6)] transition-all duration-300 hover:scale-110 hover:-translate-y-1"
        aria-label="Chat on WhatsApp"
      >
        <svg
          viewBox="0 0 24 24"
          width="24"
          height="24"
          className="w-7 h-7 fill-current stroke-none drop-shadow-sm"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.095 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
        </svg>
      </a>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen selection:bg-accent/30 selection:text-white bg-dark-bg">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Gallery />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
