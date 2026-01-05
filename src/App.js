import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useInView } from 'framer-motion';
import { Camera, X, ChevronLeft, ChevronRight, Instagram, Facebook, Twitter, Youtube, Mail, Phone, MapPin, Aperture, Film, Zap, Drone, VideoIcon, Flashlight, CameraIcon, CameraOffIcon, Pointer, MousePointer2 } from 'lucide-react';

// ===========================
// CUSTOM CURSOR COMPONENT
// ===========================
const CustomCursor = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e) => {
      if (e.target.closest('a, button, .hoverable')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <motion.div
      className="custom-cursor"
      animate={{
        x: mousePosition.x - 20,
        y: mousePosition.y - 20,
        scale: isHovering ? 1.5 : 1,
      }}
      transition={{ type: "spring", stiffness: 500, damping: 28 }}
    >
      <MousePointer2 className="cursor-icon" size={20} />
    </motion.div>
  );
};

// ===========================
// NAVBAR COMPONENT
// ===========================
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <motion.nav
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="nav-container">
        <motion.div 
          className="logo"
          whileHover={{ scale: 1.05 }}
        >
          <Camera size={28} />
          <span>MJLENS VIBES</span>
        </motion.div>
        
        <div className="nav-links">
          {['home', 'portfolio', 'about', 'contact'].map((item, idx) => (
            <motion.button
              key={item}
              onClick={() => scrollToSection(item)}
              className="nav-link hoverable"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ color: '#D4AF37' }}
            >
              {item.toUpperCase()}
            </motion.button>
          ))}
        </div>
      </div>
    </motion.nav>
  );
};

// ===========================
// HERO SECTION
// ===========================
const HeroSection = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [shutterOpen, setShutterOpen] = useState(false);

  const heroImages = [
    'https://res.cloudinary.com/dcevq942k/image/upload/v1767622341/1_zhjkul.jpg',
    'https://res.cloudinary.com/dcevq942k/image/upload/v1767622341/2_o0ohot.jpg',
    'https://res.cloudinary.com/dcevq942k/image/upload/v1767622329/3_mfm0nk.jpg',
  ];

  useEffect(() => {
    setShutterOpen(true);
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="hero-section">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentImage}
          className="hero-background"
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.9 }}
          transition={{ duration: 1.5 }}
          style={{ backgroundImage: `url(${heroImages[currentImage]})` }}
        />
      </AnimatePresence>

      <div className="hero-overlay" />

      {/* Shutter Animation */}
      <motion.div
        className="shutter-effect"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: shutterOpen ? 0 : 1 }}
        transition={{ duration: 1.2, ease: 'easeInOut' }}
      />

      <div className="hero-content">
        <motion.div
          className="camera-icon-large"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 1.3, duration: 0.8, type: 'spring' }}
        >
          <Aperture size={80} />
        </motion.div>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8 }}
        >
          MJ PHOTOGRAPHY
        </motion.h1>

        <motion.div
          className="hero-divider"
          initial={{ width: 0 }}
          animate={{ width: '200px' }}
          transition={{ delay: 1.8, duration: 0.8 }}
        />

        <motion.p
          className="hero-tagline"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2, duration: 0.8 }}
        >
          Capturing Moments That Last Forever
        </motion.p>

        <motion.button
          className="hero-cta hoverable"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 2.2, duration: 0.6 }}
          whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(212, 175, 55, 0.4)' }}
          onClick={() => document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })}
        >
          VIEW PORTFOLIO
        </motion.button>
      </div>

      <motion.div
        className="scroll-indicator"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ delay: 2.5, y: { repeat: Infinity, duration: 1.5 } }}
      >
        <div className="scroll-line" />
      </motion.div>
    </section>
  );
};

// ===========================
// LIGHTBOX COMPONENT
// ===========================
const Lightbox = ({ images, currentIndex, onClose, onNext, onPrev }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNext();
      if (e.key === 'ArrowLeft') onPrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose, onNext, onPrev]);

  return (
    <motion.div
      className="lightbox"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <button className="lightbox-close hoverable" onClick={onClose}>
        <X size={32} />
      </button>

      <button className="lightbox-nav lightbox-prev hoverable" onClick={(e) => { e.stopPropagation(); onPrev(); }}>
        <ChevronLeft size={40} />
      </button>

      <button className="lightbox-nav lightbox-next hoverable" onClick={(e) => { e.stopPropagation(); onNext(); }}>
        <ChevronRight size={40} />
      </button>

      <motion.div
        className="lightbox-content"
        onClick={(e) => e.stopPropagation()}
        initial={{ scale: 0.8, y: 50 }}
        animate={{ scale: 1, y: 0 }}
        transition={{ type: 'spring', damping: 25 }}
      >
        <img src={images[currentIndex].url} alt={images[currentIndex].title} />
        <div className="lightbox-info">
          <h3>{images[currentIndex].title}</h3>
          <p>{images[currentIndex].camera}</p>
        </div>
      </motion.div>

      <div className="lightbox-counter">
        {currentIndex + 1} / {images.length}
      </div>
    </motion.div>
  );
};

// ===========================
// PORTFOLIO SECTION
// ===========================
const PortfolioSection = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const categories = ['all', 'Wedding', 'Portrait', 'Nature', 'Street', 'Events'];

  const portfolioImages = [
    { id: 1, category: 'Wedding', url: 'https://res.cloudinary.com/dcevq942k/image/upload/v1767622513/1_wi9n0i.jpg', title: 'Engagement', camera: 'Nikon Z6 Mark II • 85mm' },
    { id: 2, category: 'Wedding', url: 'https://res.cloudinary.com/dcevq942k/image/upload/v1767622515/2_sgg20r.jpg', title: 'Ring Ceremony', camera: 'Nikon Z50 • 70-200mm ' },
    { id: 3, category: 'Wedding', url: 'https://res.cloudinary.com/dcevq942k/image/upload/v1767622516/3_sro64w.jpg', title: 'Haldi Night', camera: 'Nikon Z6 Mark II • 70-200mm ' },
    { id: 4, category: 'Wedding', url: 'https://res.cloudinary.com/dcevq942k/image/upload/v1767622549/4_o5sxxt.jpg', title: 'Haldi', camera: 'Nikon Z50• 70-200mm ' },
    { id: 5, category: 'Wedding', url: 'https://res.cloudinary.com/dcevq942k/image/upload/v1767622517/5_gcykny.jpg', title: 'Zindagi', camera: 'Nikon Z6 Mark II • 70-200mm' },
    { id: 6, category: 'Wedding', url: 'https://res.cloudinary.com/dcevq942k/image/upload/v1767627629/6_pbtqdi.jpg', title: 'Wedding Moment', camera: 'Nikon Z50• 85mm' },
    
    { id: 7, category: 'Portrait', url: 'https://res.cloudinary.com/dcevq942k/image/upload/v1767622458/1_e8ps6k.jpg', title: 'Baby', camera: 'Nikon Z6 Mark II • 70-200mm' },
    { id: 8, category: 'Portrait', url: 'https://res.cloudinary.com/dcevq942k/image/upload/v1767622482/2_pzx8jr.jpg', title: 'Treaditional', camera: 'Nikon Z6 Mark II • 85mm' },
    { id: 9, category: 'Portrait', url: 'https://res.cloudinary.com/dcevq942k/image/upload/v1767622488/3_fjdkts.jpg', title: 'Cute Smile', camera: 'Nikon Z50• 85mm' },
    { id: 10, category: 'Portrait', url: 'https://res.cloudinary.com/dcevq942k/image/upload/v1767622493/4_dt1nmp.jpg', title: 'Marathi Look', camera: 'Nikon Z6 Mark II • 85mm' },
    { id: 11, category: 'Portrait', url: 'https://res.cloudinary.com/dcevq942k/image/upload/v1767622478/5_tte64i.jpg', title: 'Friendship', camera: 'Nikon Z6 Mark II • 85mm' },
    { id: 12, category: 'Portrait', url: 'https://res.cloudinary.com/dcevq942k/image/upload/v1767622480/6_umxvkf.jpg', title: 'B&W', camera: 'Nikon Z6 Mark II • 18-50mm' },
    
    { id: 13, category: 'Nature', url: 'https://res.cloudinary.com/dcevq942k/image/upload/v1767622808/1_sttce4.jpg', title: 'River View', camera: 'Nikon Z50• 70-200mm' },
    { id: 14, category: 'Nature', url: 'https://res.cloudinary.com/dcevq942k/image/upload/v1767622825/2_xvhnbb.jpg', title: 'Sea with Beuty', camera: 'Nikon Z50• 85mm' },
    { id: 15, category: 'Nature', url: 'https://res.cloudinary.com/dcevq942k/image/upload/v1767622808/3_rjyamr.jpg', title: 'peace full Beach', camera: 'Nikon Z6 Mark II • 70-200mm' },
    { id: 16, category: 'Nature', url: 'https://res.cloudinary.com/dcevq942k/image/upload/v1767622814/4_hgan9e.jpg', title: 'Misty Morning', camera: 'Nikon Z6 Mark II • 85mm' },
    { id: 17, category: 'Nature', url: 'https://res.cloudinary.com/dcevq942k/image/upload/v1767622814/5_lxsi8e.jpg', title: 'Ash & Fire ', camera: 'Nikon Z6 Mark II • 18-50mm' },
    { id: 18, category: 'Nature', url: 'https://res.cloudinary.com/dcevq942k/image/upload/v1767622808/6_xgiryt.jpg', title: 'Silent Evening', camera: 'Nikon Z50• 70-200mm' },
    
    { id: 19, category: 'Street', url: 'https://res.cloudinary.com/dcevq942k/image/upload/v1767622731/1_wz1l7s.jpg', title: 'Lovely Couple', camera: 'Nikon Z50• 70-200mm' },
    { id: 20, category: 'Street', url: 'https://res.cloudinary.com/dcevq942k/image/upload/v1767622744/2_krtbry.jpg', title: 'Royal Rider', camera: 'Nikon Z6 Mark II • 85mm' },
    { id: 21, category: 'Street', url: 'https://res.cloudinary.com/dcevq942k/image/upload/v1767622764/3_apvknf.jpg', title: 'City', camera: 'Nikon Z50• 70-200mm' },
    { id: 22, category: 'Street', url: 'https://res.cloudinary.com/dcevq942k/image/upload/v1767622746/4_eemqap.jpg', title: 'Style', camera: 'Nikon Z6 Mark II • 18-50mm' },
    { id: 23, category: 'Street', url: 'https://res.cloudinary.com/dcevq942k/image/upload/v1767622747/5_rkq2ib.jpg', title: 'Unfilter Love ', camera: 'Nikon Z6 Mark II • 85mm' },
    { id: 24, category: 'Street', url: 'https://res.cloudinary.com/dcevq942k/image/upload/v1767622734/6_c6et60.jpg', title: 'Bappa', camera: 'Nikon Z6 Mark II • 18-50mm' },
    
    { id: 25, category: 'Events', url: 'https://res.cloudinary.com/dcevq942k/image/upload/v1767622836/1_zy4la7.jpg', title: 'Baby Shoot', camera: 'Nikon Z6 Mark II • 85mm' },
    { id: 26, category: 'Events', url: 'https://res.cloudinary.com/dcevq942k/image/upload/v1767622827/2_a3qu96.jpg', title: 'New Life',camera: 'Nikon Z50• 18-50mm' },
    { id: 27, category: 'Events', url: 'https://res.cloudinary.com/dcevq942k/image/upload/v1767622832/3_oqo0zm.jpg', title: 'Party Night', camera: 'Nikon Z50• 18-50mm' },
    { id: 28, category: 'Events', url: 'https://res.cloudinary.com/dcevq942k/image/upload/v1767622834/4_fbmqh1.jpg', title: 'Kahnna', camera: 'Nikon Z50• 70-200mm' },
    { id: 29, category: 'Events', url: 'https://res.cloudinary.com/dcevq942k/image/upload/v1767622831/5_mnrmuh.jpg', title: 'Rakhumai', camera: 'Nikon Z6 Mark II • 70-200mm' },
    { id: 30, category: 'Events', url: 'https://res.cloudinary.com/dcevq942k/image/upload/v1767622843/6_aqpqll.jpg', title: 'Navari Look', camera: 'Nikon Z6 Mark II • 85mm' },
     
  ];
  const filteredImages = selectedCategory === 'all' 
    ? portfolioImages 
    : portfolioImages.filter(img => img.category === selectedCategory);

  const openLightbox = (index) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % filteredImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
  };

  return (
    <section id="portfolio" className="portfolio-section">
      <div className="section-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="section-icon">
            <Film size={40} />
          </div>
          <h2 className="section-title">PORTFOLIO</h2>
          <p className="section-subtitle">Explore My Work Across Different Genres</p>
        </motion.div>

        <motion.div
          className="category-filters"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          {categories.map((cat, idx) => (
            <motion.button
              key={cat}
              className={`filter-btn hoverable ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setSelectedCategory(cat)}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {cat.toUpperCase()}
            </motion.button>
          ))}
        </motion.div>

        <motion.div 
          className="portfolio-grid"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, idx) => (
              <motion.div
                key={image.id}
                className="portfolio-item hoverable"
                layout
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
                whileHover={{ scale: 1.05 }}
                onClick={() => openLightbox(idx)}
              >
                <img src={image.url} alt={image.title} />
                <div className="portfolio-overlay">
                  <h3>{image.title}</h3>
                  <p>{image.camera}</p>
                  <div className="overlay-icon">
                    <Camera size={32} />
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {lightboxOpen && (
          <Lightbox
            images={filteredImages}
            currentIndex={currentImageIndex}
            onClose={() => setLightboxOpen(false)}
            onNext={nextImage}
            onPrev={prevImage}
          />
        )}
      </AnimatePresence>
    </section>
  );
};

// ===========================
// ABOUT SECTION
// ===========================
const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const gear = [
    { icon: <Camera size={48} />, name: 'Nikon Z50', type: 'Camera Body', detail: 'APS-C Mirrorless' },
    { icon: <Camera size={48} />, name: 'Nikon Z6 Mark II', type: 'Camera Body', detail: 'Full-Frame Hybrid' },
    { icon: <Aperture size={48} />, name: 'Viltrox 85mm', type: 'Prime Lens', detail: 'Portrait Excellence' },
    { icon: <Aperture size={48} />, name: 'Nikon Z 18-50mm', type: 'Kit Zoom Lens', detail: 'Everyday Versatility' },
    { icon: <Aperture size={48} />, name: 'Nikon Z 70-250mm', type: 'Telephoto Zoom Lens', detail: 'Event & Wildlife Reach' },
    { icon: <Flashlight size={48} />, name: 'Godox TT560', type: 'Flash System', detail: 'On-Camera Lighting' },
    { icon: <Drone size={48} />, name: 'DJI Mini 3 Pro', type: 'Drone', detail: 'Aerial Photography & Video' },
    { icon: <VideoIcon size={48} />, name: 'DJI RS 3 Mini', type: 'Gimbal Stabilizer', detail: 'Smooth Cinematic Motion' },

  ];

  return (
    <section id="about" className="about-section" ref={ref}>
      <div className="section-container">
        <motion.div
          className="about-content-full"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="section-icon">
            <Aperture size={40} />
          </div>
          <h2 className="section-title">ABOUT US</h2>
          <div className="golden-line" />
          
          <div className="about-text-content">
            <p className="about-text">
              We are a passionate team of visual storytellers with over 4 years of combined experience capturing life's most precious moments. Our journey began with a simple passion for freezing time, and has evolved into a dedicated craft of visual storytelling that brings emotions to life.
            </p>
            
            <p className="about-text">
              Every photograph we take is more than just an image—it's an emotion, a memory, a story waiting to be told. From intimate weddings to breathtaking landscapes, our goal is to create art that resonates with the soul. We believe in building lasting relationships with our clients and delivering timeless imagery that exceeds expectations.
            </p>

            <p className="about-text">
              Our diverse team brings unique perspectives and specialized skills to every project, ensuring that we capture your special moments from every angle with creativity, professionalism, and heart.
            </p>
          </div>

          <div className="gear-section">
            <h3 className="gear-title">OUR PROFESSIONAL GEAR</h3>
            <div className="gear-grid-expanded">
              {gear.map((item, idx) => (
                <motion.div
                  key={idx}
                  className="gear-item hoverable"
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.8 + idx * 0.1 }}
                  whileHover={{ scale: 1.08, y: -10 }}
                >
                  <motion.div 
                    className="gear-icon"
                    whileHover={{ rotate: 360 }}
                    transition={{ duration: 0.6 }}
                  >
                    {item.icon}
                  </motion.div>
                  <div className="gear-name">{item.name}</div>
                  <div className="gear-type">{item.type}</div>
                  <div className="gear-detail">{item.detail}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// ===========================
// SOCIAL SECTION
// ===========================
const SocialSection = () => {
  const socials = [
    { icon: <Instagram size={40} />, name: 'Instagram', handle: '@MJLens Vibes', url: 'https://www.instagram.com/mjlens_vibes?igsh=MWQ1M2NyZjltbWNzdA==', color: '#E4405F' },
    { icon: <Facebook size={40} />, name: 'Facebook', handle: '/MJLens Vibes', url: 'https://facebook.com', color: '#1877F2' },
    { icon: <Twitter size={40} />, name: 'Twitter', handle: '@MJLens Vibes', url: 'https://twitter.com', color: '#1DA1F2' },
    { icon: <Youtube size={40} />, name: 'YouTube', handle: '/MJLens Vibes', url: 'https://youtube.com', color: '#FF0000' },
  ];

  return (
    <section className="social-section">
      <div className="section-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="section-title">FOLLOW OUR JOURNEY</h2>
          <p className="section-subtitle">Stay Connected On Social Media</p>
        </motion.div>

        <div className="social-grid">
          {socials.map((social, idx) => (
            <motion.a
              key={idx}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="social-card hoverable"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              whileHover={{ scale: 1.05, backgroundColor: social.color }}
            >
              <motion.div
                className="social-icon"
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
              >
                {social.icon}
              </motion.div>
              <h3 className="social-name">{social.name}</h3>
              <p className="social-handle">{social.handle}</p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
};

// ===========================
// CONTACT SECTION
// ===========================
const ContactSection = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  // Replace with your WhatsApp number (include country code, no + or spaces)
  // Example: For +1 555-123-4567, use: 15551234567
  const WHATSAPP_NUMBER = '917887367573'; // REPLACE THIS WITH YOUR ACTUAL NUMBER

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Format the message for WhatsApp
    const whatsappMessage = `*New Contact Form Submission*%0A%0A` +
      `*Name:* ${formData.name}%0A` +
      `*Email:* ${formData.email}%0A` +
      `*Message:*%0A${formData.message}`;

    // Create WhatsApp URL
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${whatsappMessage}`;

    // Simulate loading, then open WhatsApp
    setTimeout(() => {
      // Open WhatsApp in new tab
      window.open(whatsappURL, '_blank');
      
      // Show success message
      setShowSuccess(true);
      setFormData({ name: '', email: '', message: '' });
      setIsSubmitting(false);
      
      // Hide success message after 5 seconds
      setTimeout(() => setShowSuccess(false), 5000);
    }, 1000);
  };

  return (
    <section id="contact" className="contact-section">
      <div className="section-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="section-icon">
            <Mail size={40} />
          </div>
          <h2 className="section-title">GET IN TOUCH</h2>
          <p className="section-subtitle">Let's Create Something Beautiful Together</p>
        </motion.div>

        <div className="contact-content">
          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="contact-item">
              <Mail size={28} />
              <div>
                <h4>Email</h4>
                <p>mjlensvibes@gmail.com</p>
              </div>
            </div>

            <div className="contact-item">
              <Phone size={28} />
              <div>
                <h4>Phone</h4>
                <p>+91 7887367573</p>
              </div>
            </div>
            <div className="contact-item">
              <MapPin size={28} />
              <div>
                <h4>Location</h4>
                <p>Nashik, IN 422222</p>
              </div>
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <AnimatePresence>
              {showSuccess && (
                <motion.div
                  className="success-message"
                  initial={{ opacity: 0, y: -20, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -20, scale: 0.8 }}
                  transition={{ duration: 0.5 }}
                >
                  <Aperture size={32} className="success-icon" />
                  <div>
                    <h4>Opening WhatsApp!</h4>
                    <p>Your message is ready to send. Complete it in WhatsApp.</p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="form-group">
              <input
                type="text"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
            <div className="form-group">
              <textarea
                placeholder="Your Message"
                rows="6"
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
              />
            </div>
            <motion.button
              type="submit"
              className="submit-btn hoverable"
              disabled={isSubmitting}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              {isSubmitting ? (
                <motion.div
                  className="loading-spinner"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                >
                  <Aperture size={24} />
                </motion.div>
              ) : (
                <>
                  <Camera size={24} />
                  <span>SEND MESSAGE</span>
                </>
              )}
            </motion.button>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

// ===========================
// FOOTER COMPONENT
// ===========================
const Footer = () => {
  const socials = [
    { icon: <Instagram size={24} />, url: 'https://www.instagram.com/mjlens_vibes?igsh=MWQ1M2NyZjltbWNzdA==' },
    { icon: <Facebook size={24} />, url: 'https://facebook.com' },
    { icon: <Twitter size={24} />, url: 'https://twitter.com' },
    { icon: <Youtube size={24} />, url: 'https://youtube.com' },
  ];

  return (
    <footer className="footer">
      <div className="footer-content">
        <motion.div
          className="footer-logo"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Aperture size={40} />
          <span>MJLENS VIBES</span>
        </motion.div>

        <div className="footer-socials">
          {socials.map((social, idx) => (
            <motion.a
              key={idx}
              href={social.url}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social hoverable"
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ scale: 1.2, color: '#D4AF37' }}
            >
              {social.icon}
            </motion.a>
          ))}
        </div>

        <motion.p
          className="footer-copyright"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          © 2026 MJLENS VIBES | MJ Photography. All rights reserved.
        </motion.p>
      </div>
    </footer>
  );
};

// ===========================
// MAIN APP COMPONENT
// ===========================
export default function App() {
  return (
    <div className="app">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@400;600;700&family=Cormorant+Garamond:wght@300;400;500&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: 'Cormorant Garamond', serif;
          background: #0a0a0a;
          color: #ffffff;
          overflow-x: hidden;
          cursor: none;
        }

        .app {
          position: relative;
        }

        /* ===========================
           CUSTOM CURSOR
        =========================== */
        .custom-cursor {
          position: fixed;
          width: 40px;
          height: 40px;
          pointer-events: none;
          z-index: 10000;
          mix-blend-mode: difference;
        }

        .cursor-icon {
          color: #D4AF37;
          filter: drop-shadow(0 0 10px rgba(212, 175, 55, 0.6));
        }

        /* ===========================
           NAVBAR
        =========================== */
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          padding: 1.5rem 0;
          transition: all 0.3s ease;
        }

        .navbar.scrolled {
          background: rgba(10, 10, 10, 0.95);
          backdrop-filter: blur(10px);
          padding: 1rem 0;
          box-shadow: 0 4px 30px rgba(212, 175, 55, 0.1);
        }

        .nav-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          font-family: 'Cinzel', serif;
          font-size: 1.5rem;
          font-weight: 700;
          color: #D4AF37;
          letter-spacing: 2px;
        }

        .nav-links {
          display: flex;
          gap: 2.5rem;
        }

        .nav-link {
          background: none;
          border: none;
          color: #ffffff;
          font-family: 'Cinzel', serif;
          font-size: 0.9rem;
          letter-spacing: 1.5px;
          cursor: pointer;
          position: relative;
          transition: color 0.3s ease;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -5px;
          left: 0;
          width: 0;
          height: 2px;
          background: #D4AF37;
          transition: width 0.3s ease;
        }

        .nav-link:hover::after {
          width: 100%;
        }

        /* ===========================
           HERO SECTION
        =========================== */
        .hero-section {
          position: relative;
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .hero-background {
          position: absolute;
          inset: 0;
          background-size: cover;
          background-position: center;
        }

        .hero-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to bottom,
            rgba(10, 10, 10, 0.3),
            rgba(10, 10, 10, 0.7)
          );
        }

        .shutter-effect {
          position: absolute;
          inset: 0;
          background: #0a0a0a;
          transform-origin: top;
          z-index: 100;
        }

        .hero-content {
          position: relative;
          z-index: 10;
          text-align: center;
          padding: 2rem;
        }

        .camera-icon-large {
          color: #D4AF37;
          margin-bottom: 2rem;
          filter: drop-shadow(0 0 30px rgba(212, 175, 55, 0.5));
        }

        .hero-title {
          font-family: 'Cinzel', serif;
          font-size: 5rem;
          font-weight: 700;
          letter-spacing: 8px;
          margin-bottom: 1rem;
          text-shadow: 0 0 40px rgba(212, 175, 55, 0.3);
        }

        .hero-divider {
          height: 2px;
          background: linear-gradient(
            to right,
            transparent,
            #D4AF37,
            transparent
          );
          margin: 2rem auto;
        }

        .hero-tagline {
          font-size: 1.8rem;
          font-weight: 300;
          letter-spacing: 3px;
          color: #cccccc;
          margin-bottom: 3rem;
        }

        .hero-cta {
          padding: 1rem 3rem;
          background: transparent;
          border: 2px solid #D4AF37;
          color: #D4AF37;
          font-family: 'Cinzel', serif;
          font-size: 1rem;
          letter-spacing: 2px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .hero-cta:hover {
          background: #D4AF37;
          color: #0a0a0a;
        }

        .scroll-indicator {
          position: absolute;
          bottom: 3rem;
          left: 50%;
          transform: translateX(-50%);
        }

        .scroll-line {
          width: 2px;
          height: 60px;
          background: linear-gradient(to bottom, #D4AF37, transparent);
        }

        /* ===========================
           SECTION STYLING
        =========================== */
        .section-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 6rem 2rem;
        }

        .section-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .section-icon {
          color: #D4AF37;
          margin-bottom: 1rem;
          display: flex;
          justify-content: center;
        }

        .section-title {
          font-family: 'Cinzel', serif;
          font-size: 3.5rem;
          font-weight: 700;
          letter-spacing: 6px;
          margin-bottom: 1rem;
        }

        .section-subtitle {
          font-size: 1.3rem;
          color: #999999;
          letter-spacing: 2px;
        }

        /* ===========================
           PORTFOLIO SECTION
        =========================== */
        .portfolio-section {
          background: #0a0a0a;
        }

        .category-filters {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 1rem;
          margin-bottom: 4rem;
        }

        .filter-btn {
          padding: 0.75rem 2rem;
          background: transparent;
          border: 2px solid #333333;
          color: #ffffff;
          font-family: 'Cinzel', serif;
          font-size: 0.9rem;
          letter-spacing: 1.5px;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .filter-btn.active,
        .filter-btn:hover {
          border-color: #D4AF37;
          background: #D4AF37;
          color: #0a0a0a;
        }

        .portfolio-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2rem;
        }

        .portfolio-item {
          position: relative;
          aspect-ratio: 3/4;
          overflow: hidden;
          cursor: pointer;
          border: 2px solid #222222;
          transition: border-color 0.3s ease;
        }

        .portfolio-item:hover {
          border-color: #D4AF37;
        }

        .portfolio-item img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }

        .portfolio-item:hover img {
          transform: scale(1.1);
        }

        .portfolio-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            to top,
            rgba(10, 10, 10, 0.95),
            transparent 50%
          );
          display: flex;
          flex-direction: column;
          justify-content: flex-end;
          padding: 2rem;
          opacity: 0;
          transition: opacity 0.4s ease;
        }

        .portfolio-item:hover .portfolio-overlay {
          opacity: 1;
        }

        .portfolio-overlay h3 {
          font-family: 'Cinzel', serif;
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
          color: #D4AF37;
        }

        .portfolio-overlay p {
          font-size: 0.9rem;
          color: #cccccc;
        }

        .overlay-icon {
          position: absolute;
          top: 2rem;
          right: 2rem;
          color: #D4AF37;
        }

        /* ===========================
           LIGHTBOX
        =========================== */
        .lightbox {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.95);
          z-index: 2000;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
        }

        .lightbox-close {
          position: absolute;
          top: 2rem;
          right: 2rem;
          background: rgba(212, 175, 55, 0.2);
          border: 2px solid #D4AF37;
          color: #D4AF37;
          width: 60px;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          z-index: 10;
          transition: all 0.3s ease;
        }

        .lightbox-close:hover {
          background: #D4AF37;
          color: #0a0a0a;
        }

        .lightbox-nav {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          background: rgba(212, 175, 55, 0.2);
          border: 2px solid #D4AF37;
          color: #D4AF37;
          width: 60px;
          height: 60px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          z-index: 10;
        }

        .lightbox-nav:hover {
          background: #D4AF37;
          color: #0a0a0a;
        }

        .lightbox-prev {
          left: 2rem;
        }

        .lightbox-next {
          right: 2rem;
        }

        .lightbox-content {
          max-width: 90vw;
          max-height: 85vh;
        }

        .lightbox-content img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          border: 3px solid #D4AF37;
        }

        .lightbox-info {
          text-align: center;
          margin-top: 1.5rem;
        }

        .lightbox-info h3 {
          font-family: 'Cinzel', serif;
          font-size: 1.8rem;
          color: #D4AF37;
          margin-bottom: 0.5rem;
        }

        .lightbox-info p {
          color: #cccccc;
          font-size: 1.1rem;
        }

        .lightbox-counter {
          position: absolute;
          bottom: 2rem;
          left: 50%;
          transform: translateX(-50%);
          color: #D4AF37;
          font-family: 'Cinzel', serif;
          font-size: 1.2rem;
          letter-spacing: 2px;
        }

        /* ===========================
           ABOUT SECTION
        =========================== */
        .about-section {
          background: linear-gradient(to bottom, #0a0a0a, #151515);
        }

        .about-content-full {
          max-width: 1200px;
          margin: 0 auto;
          text-align: center;
        }

        .about-text-content {
          max-width: 900px;
          margin: 0 auto 4rem;
        }

        .golden-line {
          width: 100px;
          height: 3px;
          background: #D4AF37;
          margin: 2rem auto;
        }

        .about-text {
          font-size: 1.2rem;
          line-height: 1.8;
          color: #cccccc;
          margin-bottom: 1.5rem;
          text-align: left;
        }

        .gear-section {
          margin-top: 4rem;
        }

        .gear-title {
          font-family: 'Cinzel', serif;
          font-size: 2rem;
          color: #D4AF37;
          letter-spacing: 3px;
          margin-bottom: 3rem;
        }

        .gear-grid-expanded {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
          gap: 2rem;
          max-width: 1400px;
          margin: 0 auto;
        }

        .gear-item {
          text-align: center;
          padding: 2.5rem 1.5rem;
          background: rgba(212, 175, 55, 0.03);
          border: 2px solid #222222;
          transition: all 0.4s ease;
          cursor: pointer;
          position: relative;
          overflow: hidden;
        }

        .gear-item::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(212, 175, 55, 0.1),
            transparent
          );
          transition: left 0.5s ease;
        }

        .gear-item:hover::before {
          left: 100%;
        }

        .gear-item:hover {
          border-color: #D4AF37;
          background: rgba(212, 175, 55, 0.08);
          box-shadow: 0 10px 40px rgba(212, 175, 55, 0.2);
          transform: translateY(-10px) scale(1.05);
        }

        .gear-icon {
          color: #D4AF37;
          margin-bottom: 1.5rem;
          display: inline-block;
        }

        .gear-name {
          font-family: 'Cinzel', serif;
          font-size: 1.1rem;
          margin-bottom: 0.5rem;
          color: #ffffff;
        }

        .gear-type {
          font-size: 0.95rem;
          color: #D4AF37;
          margin-bottom: 0.5rem;
          letter-spacing: 1px;
        }

        .gear-detail {
          font-size: 0.85rem;
          color: #999999;
          font-style: italic;
        }

        /* ===========================
           SOCIAL SECTION
        =========================== */
        .social-section {
          background: #0a0a0a;
        }

        .social-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }

        .social-card {
          padding: 3rem 2rem;
          background: rgba(212, 175, 55, 0.05);
          border: 2px solid #222222;
          text-align: center;
          text-decoration: none;
          color: #ffffff;
          transition: all 0.4s ease;
        }

        .social-card:hover {
          border-color: #D4AF37;
        }

        .social-icon {
          margin-bottom: 1.5rem;
        }

        .social-name {
          font-family: 'Cinzel', serif;
          font-size: 1.5rem;
          margin-bottom: 0.5rem;
        }

        .social-handle {
          color: #999999;
          font-size: 1.1rem;
        }

        /* ===========================
           CONTACT SECTION
        =========================== */
        .contact-section {
          background: linear-gradient(to bottom, #0a0a0a, #151515);
        }

        .contact-content {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 4rem;
        }

        .contact-info {
          display: flex;
          flex-direction: column;
          gap: 3rem;
        }

        .contact-item {
          display: flex;
          gap: 1.5rem;
          align-items: flex-start;
          color: #D4AF37;
        }

        .contact-item h4 {
          font-family: 'Cinzel', serif;
          font-size: 1.3rem;
          margin-bottom: 0.5rem;
          color: #ffffff;
        }

        .contact-item p {
          font-size: 1.1rem;
          color: #cccccc;
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .form-group input,
        .form-group textarea {
          width: 100%;
          padding: 1.2rem;
          background: rgba(212, 175, 55, 0.05);
          border: 2px solid #222222;
          color: #ffffff;
          font-family: 'Cormorant Garamond', serif;
          font-size: 1.1rem;
          transition: all 0.3s ease;
        }

        .form-group input:focus,
        .form-group textarea:focus {
          outline: none;
          border-color: #D4AF37;
          background: rgba(212, 175, 55, 0.1);
        }

        .form-group input::placeholder,
        .form-group textarea::placeholder {
          color: #666666;
        }

        .submit-btn {
          padding: 1.2rem 3rem;
          background: transparent;
          border: 2px solid #D4AF37;
          color: #D4AF37;
          font-family: 'Cinzel', serif;
          font-size: 1rem;
          letter-spacing: 2px;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          transition: all 0.3s ease;
        }

        .submit-btn:hover:not(:disabled) {
          background: #D4AF37;
          color: #0a0a0a;
        }

        .submit-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .loading-spinner {
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .success-message {
          display: flex;
          align-items: center;
          gap: 1.5rem;
          padding: 1.5rem;
          background: rgba(212, 175, 55, 0.1);
          border: 2px solid #D4AF37;
          border-radius: 8px;
          margin-bottom: 2rem;
        }

        .success-icon {
          color: #D4AF37;
          flex-shrink: 0;
          animation: successPulse 2s ease-in-out infinite;
        }

        @keyframes successPulse {
          0%, 100% {
            transform: scale(1);
            opacity: 1;
          }
          50% {
            transform: scale(1.1);
            opacity: 0.8;
          }
        }

        .success-message h4 {
          font-family: 'Cinzel', serif;
          font-size: 1.3rem;
          color: #D4AF37;
          margin-bottom: 0.5rem;
        }

        .success-message p {
          font-size: 1rem;
          color: #cccccc;
        }

        /* ===========================
           FOOTER
        =========================== */
        .footer {
          background: #000000;
          padding: 3rem 2rem;
          border-top: 2px solid #D4AF37;
        }

        .footer-content {
          max-width: 1400px;
          margin: 0 auto;
          text-align: center;
        }

        .footer-logo {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          font-family: 'Cinzel', serif;
          font-size: 1.5rem;
          color: #D4AF37;
          letter-spacing: 2px;
          margin-bottom: 2rem;
        }

        .footer-socials {
          display: flex;
          justify-content: center;
          gap: 2rem;
          margin-bottom: 2rem;
        }

        .footer-social {
          color: #ffffff;
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .footer-copyright {
          color: #666666;
          font-size: 0.95rem;
          letter-spacing: 1px;
        }

        /* ===========================
           RESPONSIVE
        =========================== */
        @media (max-width: 1024px) {
          .hero-title {
            font-size: 3.5rem;
          }

          .contact-content {
            grid-template-columns: 1fr;
          }

          .gear-grid-expanded {
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 1.5rem;
          }

          .nav-links {
            gap: 1.5rem;
          }
        }

        @media (max-width: 768px) {
          .hero-title {
            font-size: 2.5rem;
            letter-spacing: 4px;
          }

          .hero-tagline {
            font-size: 1.3rem;
          }

          .section-title {
            font-size: 2.5rem;
          }

          .portfolio-grid {
            grid-template-columns: 1fr;
          }

          .gear-grid-expanded {
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
          }

          .gear-item {
            padding: 2rem 1rem;
          }

          .social-grid {
            grid-template-columns: 1fr;
          }

          .nav-links {
            display: none;
          }

          .lightbox-nav {
            width: 50px;
            height: 50px;
          }

          .lightbox-prev {
            left: 1rem;
          }

          .lightbox-next {
            right: 1rem;
          }
        }

        @media (max-width: 480px) {
          .hero-title {
            font-size: 2rem;
            letter-spacing: 2px;
          }

          .section-container {
            padding: 4rem 1rem;
          }

          .category-filters {
            gap: 0.5rem;
          }

          .filter-btn {
            padding: 0.5rem 1rem;
            font-size: 0.8rem;
          }

          .gear-grid-expanded {
            grid-template-columns: 1fr;
          }

          .gear-item {
            padding: 1.5rem 1rem;
          }

          .gear-name {
            font-size: 1rem;
          }
        }
      `}</style>

      <CustomCursor />
      <Navbar />
      <HeroSection />
      <PortfolioSection />
      <AboutSection />
      <SocialSection />
      <ContactSection />
      <Footer />
    </div>
  );
}