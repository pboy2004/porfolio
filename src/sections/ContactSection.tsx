import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Instagram, Mail, MessageCircle, ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const contactLinks = [
  {
    id: 'instagram',
    name: 'Instagram',
    url: 'https://www.instagram.com/oualyd_azzi/',
    icon: Instagram,
    label: '@oualyd_azzi',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    url: 'https://wa.me/212675235004',
    icon: MessageCircle,
    label: '+212 675 235 004',
  },
  {
    id: 'gmail',
    name: 'Email',
    url: 'mailto:azzi.oualyd@gmail.com',
    icon: Mail,
    label: 'azzi.oualyd@gmail.com',
  },
];

const platformLinks = [
  {
    id: 'fiverr',
    name: 'Fiverr',
    url: 'https://www.fiverr.com/s/2KNo4qQ',
    logo: '/images/fiverr logo.png',
  },
  {
    id: 'displate',
    name: 'Displate',
    url: 'https://displate.com/artist/PBoy?art=675ffb9ab5911',
    logo: '/images/displate logo.png',
  },
];

const ContactSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const platformsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const links = linksRef.current;
    const platforms = platformsRef.current;

    if (!section || !content || !links || !platforms) return;

    const ctx = gsap.context(() => {
      // Content animation
      gsap.fromTo(
        content.children,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: content,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Links animation
      const linkItems = links.querySelectorAll('.contact-link');
      gsap.fromTo(
        linkItems,
        { opacity: 0, x: -30 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: links,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Platforms animation
      const platformItems = platforms.querySelectorAll('.platform-link');
      gsap.fromTo(
        platformItems,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: platforms,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative w-full py-20 lg:py-32 bg-dark"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-dark-secondary/50 via-dark to-dark" />
      
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-neon/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-neon/3 rounded-full blur-3xl" />

      <div className="relative z-10 w-full px-6 lg:px-12 xl:px-20">
        <div className="max-w-5xl mx-auto">
          {/* Section Header */}
          <div ref={contentRef} className="text-center mb-12 lg:mb-16">
            <p className="font-mono text-xs tracking-[0.2em] text-neon uppercase mb-4">
              Get in Touch
            </p>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-foreground mb-4">
              Let&apos;s <span className="text-neon">Connect</span>
            </h2>
            <p className="text-muted-foreground text-base lg:text-lg max-w-2xl mx-auto">
              Open for freelance projects, collaborations, and brand partnerships. 
              Tell me what you&apos;re building—I&apos;ll reply within 24 hours.
            </p>
          </div>

          {/* Contact Links */}
          <div
            ref={linksRef}
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6 mb-12 lg:mb-16"
          >
            {contactLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.id}
                  href={link.url}
                  target={link.id === 'gmail' ? '_self' : '_blank'}
                  rel={link.id === 'gmail' ? '' : 'noopener noreferrer'}
                  className="contact-link group relative flex flex-col items-center p-6 lg:p-8 rounded-xl bg-dark-secondary/50 border border-border/50 hover:border-neon/50 transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Icon */}
                  <div className="w-14 h-14 rounded-full bg-neon/10 flex items-center justify-center mb-4 group-hover:bg-neon/20 transition-colors">
                    <Icon className="w-6 h-6 text-neon" />
                  </div>
                  
                  {/* Name */}
                  <h3 className="font-heading font-semibold text-lg text-foreground mb-1">
                    {link.name}
                  </h3>
                  
                  {/* Label */}
                  <p className="text-muted-foreground text-sm text-center">
                    {link.label}
                  </p>
                  
                  {/* Hover glow */}
                  <div className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none shadow-neon" />
                </a>
              );
            })}
          </div>

          {/* Platform Links */}
          <div ref={platformsRef} className="text-center">
            <p className="font-mono text-xs tracking-[0.2em] text-muted-foreground uppercase mb-6">
              Also Available On
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              {platformLinks.map((platform) => (
                <a
                  key={platform.id}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="platform-link group flex items-center gap-4 px-6 py-4 rounded-xl bg-dark-secondary/50 border border-border/50 hover:border-neon/50 transition-all duration-300 hover:-translate-y-1"
                >
                  {/* Logo */}
                  <div className="w-12 h-12 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center overflow-hidden">
                    <img
                      src={platform.logo}
                      alt={platform.name}
                      className="w-8 h-8 object-contain"
                    />
                  </div>
                  
                  {/* Text */}
                  <div className="text-left">
                    <h4 className="font-heading font-semibold text-foreground group-hover:text-neon transition-colors">
                      {platform.name}
                    </h4>
                    <p className="text-muted-foreground text-xs flex items-center gap-1">
                      Visit profile
                      <ExternalLink size={10} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Footer */}
          <div className="mt-16 lg:mt-24 pt-8 border-t border-border/30">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              {/* Logo */}
              <div className="flex items-center gap-3">
                <img
                  src="/images/my logo.png"
                  alt="PBoy Logo"
                  className="h-8 w-auto object-contain"
                />
                
              </div>
              
              {/* Copyright */}
              <p className="text-muted-foreground text-sm text-center">
                © {new Date().getFullYear()} AZZI Oualyd. All rights reserved.
              </p>
              
              {/* Back to top */}
              <button
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className="text-sm text-muted-foreground hover:text-neon transition-colors"
              >
                Back to top
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
