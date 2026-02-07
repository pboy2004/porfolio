import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const HeroSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLHeadingElement>(null);
  const roleRef = useRef<HTMLParagraphElement>(null);
  const bioRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const image = imageRef.current;
    const name = nameRef.current;
    const role = roleRef.current;
    const bio = bioRef.current;
    const cta = ctaRef.current;

    if (!section || !content || !image || !name || !role || !bio || !cta) return;

    const ctx = gsap.context(() => {
      // Initial state
      gsap.set([name, role, bio, cta], { opacity: 0, y: 30 });
      gsap.set(image, { opacity: 0, x: 50, scale: 0.95 });

      // Entrance animation timeline
      const tl = gsap.timeline({ delay: 0.3 });

      tl.to(image, {
        opacity: 1,
        x: 0,
        scale: 1,
        duration: 1,
        ease: 'power3.out',
      })
        .to(
          name,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: 'power3.out',
          },
          '-=0.6'
        )
        .to(
          role,
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
          },
          '-=0.5'
        )
        .to(
          bio,
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: 'power3.out',
          },
          '-=0.5'
        )
        .to(
          cta,
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
          },
          '-=0.4'
        );

      // Scroll-triggered exit animation
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=100%',
          pin: true,
          scrub: 0.5,
          onLeaveBack: () => {
            // Reset elements when scrolling back to top
            gsap.to([name, role, bio, cta], { opacity: 1, y: 0, duration: 0.3 });
            gsap.to(image, { opacity: 1, x: 0, scale: 1, duration: 0.3 });
          },
        },
      });

      // Exit animations
      scrollTl
        .fromTo(
          content,
          { opacity: 1, y: 0 },
          { opacity: 0, y: -50, ease: 'power2.in' },
          0.7
        )
        .fromTo(
          image,
          { opacity: 1, x: 0, scale: 1 },
          { opacity: 0, x: 30, scale: 0.98, ease: 'power2.in' },
          0.7
        );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToWorks = () => {
    const worksSection = document.getElementById('works');
    if (worksSection) {
      worksSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full min-h-screen flex items-center bg-dark overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-dark via-dark to-dark-secondary" />
      
      {/* Subtle grid pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(rgba(182, 255, 46, 0.3) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(182, 255, 46, 0.3) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 w-full px-6 lg:px-12 xl:px-20 py-20 lg:py-0">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8 max-w-7xl mx-auto">
          {/* Text Content */}
          <div
            ref={contentRef}
            className="flex-1 text-center lg:text-left order-2 lg:order-1"
          >
            {/* Logo */}
            <div className="mb-6 flex justify-center lg:justify-start">
              <img
                src="/images/my logo.png"
                alt="PBoy Logo"
                className="h-12 lg:h-16 w-auto object-contain"
              />
            </div>

            {/* Name */}
            <h1
              ref={nameRef}
              className="font-heading font-bold text-5xl sm:text-6xl lg:text-7xl xl:text-8xl text-foreground mb-4"
            >
              AZZI{' '}
              <span className="text-neon">Oualyd</span>
            </h1>

            {/* Role */}
            <p
              ref={roleRef}
              className="font-mono text-xs lg:text-sm tracking-[0.2em] text-neon uppercase mb-6"
            >
              Graphic Designer & Car Poster Artist
            </p>

            {/* Bio */}
            <p
              ref={bioRef}
              className="text-muted-foreground text-base lg:text-lg max-w-xl mx-auto lg:mx-0 leading-relaxed mb-8"
            >
              Graphic designer and architecture student with over 3 years of professional experience. 
              Active on Fiverr and Displate, specialized in poster design—especially car posters. 
              Strong mastery of Adobe Photoshop and Illustrator, creating professional presentations 
              with Canva Pro and using AI tools for image generation and visual reports.
            </p>

            {/* CTA Button */}
            <button
              ref={ctaRef}
              onClick={scrollToWorks}
              className="inline-flex items-center gap-2 px-8 py-3 bg-neon text-dark font-semibold rounded-full hover:shadow-neon-strong transition-all duration-300 hover:-translate-y-1"
            >
              View Works
              <ChevronDown size={18} />
            </button>
          </div>

          {/* Portrait Image */}
          <div
            ref={imageRef}
            className="flex-1 flex justify-center lg:justify-end order-1 lg:order-2"
          >
            <div className="relative">
              {/* Glow effect */}
              <div className="absolute -inset-4 bg-neon/20 rounded-2xl blur-2xl opacity-50" />
              
              {/* Image container */}
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-2xl overflow-hidden card-shadow">
                <img
                  src="/images/oualyd.jpg"
                  alt="AZZI Oualyd"
                  className="w-full h-full object-cover"
                />
                
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark/40 to-transparent" />
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -bottom-3 -right-3 w-24 h-24 border-2 border-neon/30 rounded-2xl" />
              <div className="absolute -top-3 -left-3 w-16 h-16 bg-neon/10 rounded-lg" />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark to-transparent" />
    </section>
  );
};

export default HeroSection;
