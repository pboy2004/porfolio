import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, X } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

// Car poster images - easy to add/remove/modify
const carPosters = [
  { id: 1, src: '/images/audi rs7.jpg', title: 'Audi RS7', category: 'Poster Design' },
  { id: 2, src: '/images/ferrari laferrari_.jpg', title: 'Ferrari LaFerrari', category: 'Poster Design' },
  { id: 3, src: '/images/porsche gt3 rs.jpg', title: 'Porsche GT3 RS', category: 'Poster Design' },
  { id: 4, src: '/images/lambo.jpg', title: 'Lamborghini Revuelto', category: 'Poster Design' },
  { id: 5, src: '/images/audi rse.jpg', title: 'Audi RSE', category: 'Poster Design' },
  { id: 6, src: '/images/bmw m3 c.jpg', title: 'BMW M3 C', category: 'Poster Design' },
  { id: 7, src: '/images/bmw.jpg', title: 'BMW', category: 'Poster Design' },
  { id: 8, src: '/images/bmwm2.jpg', title: 'BMW M2', category: 'Poster Design' },
  { id: 9, src: '/images/bmwm5.jpg', title: 'BMW M5', category: 'Poster Design' },
  { id: 10, src: '/images/bugatti chiron.jpg', title: 'Bugatti Chiron', category: 'Poster Design' },
  { id: 11, src: '/images/bugatti tourbillon.jpg', title: 'Bugatti Tourbillon', category: 'Poster Design' },
  { id: 12, src: '/images/bugatti veyron.jpg', title: 'Bugatti Veyron', category: 'Poster Design' },
  { id: 13, src: '/images/corvette c8.jpg', title: 'Corvette C8', category: 'Poster Design' },
  { id: 14, src: '/images/dodge challenger.jpg', title: 'Dodge Challenger', category: 'Poster Design' },
  { id: 15, src: '/images/Ferrari F40.jpg', title: 'Ferrari F40', category: 'Poster Design' },
  { id: 16, src: '/images/ferrari pista.jpg', title: 'Ferrari Pista', category: 'Poster Design' },
  { id: 17, src: '/images/jesko.jpg', title: 'Koenigsegg Jesko', category: 'Poster Design' },
  { id: 18, src: '/images/maclaren.jpg', title: 'McLaren', category: 'Poster Design' },
  { id: 19, src: '/images/mercedes amg gt a1.jpg', title: 'Mercedes AMG GT', category: 'Poster Design' },
  { id: 20, src: '/images/mercedes gwagen.jpg', title: 'Mercedes G-Wagen', category: 'Poster Design' },
  { id: 21, src: '/images/mercedes sls amg.jpg', title: 'Mercedes SLS AMG', category: 'Poster Design' },
  { id: 22, src: '/images/pagani.jpg', title: 'Pagani', category: 'Poster Design' },
  { id: 23, src: '/images/porsche carrera gt.jpg', title: 'Porsche Carrera GT', category: 'Poster Design' },
  { id: 24, src: '/images/porsche carrera gts.jpg', title: 'Porsche Carrera GTS', category: 'Poster Design' },
  { id: 25, src: '/images/porsche gt4rs.jpg', title: 'Porsche GT4 RS', category: 'Poster Design' },
  { id: 26, src: '/images/skyline.jpg', title: 'Nissan Skyline', category: 'Poster Design' },
  { id: 27, src: '/images/supra mk4.jpg', title: 'Toyota Supra MK4', category: 'Poster Design' },
  { id: 28, src: '/images/ferrari stradal.jpg', title: 'Ferrari Stradal', category: 'Poster Design' },
  { id: 29, src: '/images/Mclaren 765lt.jpg', title: 'Mclaren 765lt', category: 'Poster Design' },
  { id: 30, src: '/images/Mclaren senna.jpg', title: 'Mclaren senna', category: 'Poster Design' },
  { id: 31, src: '/images/Toyota Supra MK4.jpg', title: 'Toyota Supra MK4', category: 'Poster Design' },
  { id: 32, src: '/images/BMW M5 E60.jpg', title: 'BMW M5 E60', category: 'Poster Design' },
  { id: 33, src: '/images/koenigsegg jesko absolute.jpg', title: 'Koenigsegg Jesko Absolute', category: 'Poster Design' },
  { id: 34, src: '/images/BMW M2 G87.jpg', title: 'BMW M2 G87', category: 'Poster Design' },
  { id: 35, src: '/images/BMW M4 G82.jpg', title: 'BMW M4 G82', category: 'Poster Design' },
  { id: 36, src: '/images/lamborghini aventador svj 63.jpg', title: 'Lamborghini Aventador SVJ 63', category: 'Poster Design' },
  { id: 37, src: '/images/lamborghini huracan ste.jpg', title: 'Lamborghini Huracan STE', category: 'Poster Design' },
  { id: 38, src: '/images/nissan gtr r34.jpg', title: 'Nissan GTR R34', category: 'Poster Design' },
  { id: 39, src: '/images/Rolls-Royce Waith black badge.jpg', title: 'Rolls-Royce Waith black badge', category: 'Poster Design' },
  { id: 40, src: '/images/Pagani Huayra BC.jpg', title: 'Pagani Huayra BC', category: 'Poster Design' },
  { id: 41, src: '/images/Audi RS6 Avant.jpg', title: 'Audi RS6 Avant', category: 'Poster Design' },
  { id: 42, src: '/images/porsche cayman.jpg', title: 'Porsche Cayman', category: 'Poster Design' },
  { id: 43, src: '/images/porsche taycan.jpg', title: 'Porsche Taycan', category: 'Poster Design' },
  { id: 44, src: '/images/Dodge Challenger Hellcat.jpg', title: 'Dodge Challenger Hellcat', category: 'Poster Design' },
  { id: 45, src: '/images/BMW M3 Competition.jpg', title: 'BMW M3 Competition', category: 'Poster Design' },
  { id: 46, src: '/images/Corvette.jpg', title: 'Corvette', category: 'Poster Design' },
  { id: 47, src: '/images/corvette c7 a3.jpg', title: 'corvette c7', category: 'Poster Design' },
  { id: 48, src: '/images/ferraria1.jpg', title: 'Ferrari F40', category: 'Poster Design' },
  { id: 49, src: '/images/gtr35.jpg', title: 'Nissan GTR R 35', category: 'Poster Design' },
  { id: 50, src: '/images/jeep.jpg', title: 'Jeep Wrangler', category: 'Poster Design' },
  { id: 51, src: '/images/mclaren p1.jpg', title: 'mclaren p1', category: 'Poster Design' },
  { id: 52, src: '/images/skylinea1.jpg', title: 'skyline (gtr r34)', category: 'Poster Design' },
  { id: 53, src: '/images/supra a3.jpg', title: 'Toyota Supra MK5', category: 'Poster Design' },
  { id: 54, src: '/images/BMW M340i.jpg', title: 'BMW M340i', category: 'Poster Design' },
  { id: 55, src: '/images/Porsche 911.jpg', title: 'Porsche 911', category: 'Poster Design' },

];
const aiPosters = [
  { id: 100, src: "/images/ai Ford F-150 Raptor R.jpg", title: "Ford F-150 Raptor R", category: "AI Work" },
  { id: 101, src: "/images/ai Chevrolet Camaro ZL1.jpg", title: "Chevrolet Camaro ZL1", category: "AI Work" },
  { id: 102, src: "/images/ai Lamborghini Huracán Sterrato.jpg", title: "Lamborghini Huracán Sterrato", category: "AI Work" },
  { id: 114, src: "/images/ai Audi RS Q8.jpg", title: "Audi RS Q8", category: "AI Work" },
  { id: 116, src: "/images/ai Mercedes-AMG G63.jpg", title: "Mercedes-AMG G63", category: "AI Work" },
  { id: 103, src: "/images/ai Maserati GranTurismo Folgore.jpg", title: "Maserati GranTurismo Folgore", category: "AI Work" },
  { id: 104, src: "/images/ai Rolls-Royce Spectre.jpg", title: "Rolls-Royce Spectre", category: "AI Work" },
  { id: 105, src: "/images/ai Aston Martin Vanquish.jpg", title: "Aston Martin Vanquish", category: "AI Work" },
  { id: 115, src: "/images/ai Porsche 911.jpg", title: "Porsche 911", category: "AI Work" },
  { id: 117, src: "/images/ai Jaguar XKRS.jpg", title: "Jaguar XKRS", category: "AI Work" },
  { id: 106, src: "/images/ai Koenigsegg Regera.jpg", title: "Koenigsegg Regera", category: "AI Work" },
  { id: 107, src: "/images/ai Pagani Huayra.jpg", title: "Pagani Huayra", category: "AI Work" },
  { id: 108, src: "/images/ai Bugatti Chiron Super Sport.jpg", title: "Bugatti Chiron Super Sport", category: "AI Work" },
  { id: 119, src: "/images/ai ferrari la ferrari.jpg", title: "Ferrari La Ferrari", category: "AI Work" },
  { id: 118, src: "/images/ai McLaren F1.jpg", title: "McLaren F1", category: "AI Work" },
  { id: 109, src: "/images/ai McLaren Artura.jpg", title: "McLaren Artura", category: "AI Work" },
  { id: 110, src: "/images/ai Nissan Z Nismo.jpg", title: "Nissan Z Nismo", category: "AI Work" },
  { id: 111, src: "/images/ai Supra MK5.jpg", title: "Supra MK5", category: "AI Work" },
  { id: 113, src: "/images/ai bmw m4 cswith filter.jpg", title: "BMW M4 cs", category: "AI Work" },
  { id: 120, src: "/images/ai Porsche 718 Cayman GT4.jpg", title: "Porsche 718 Cayman GT4", category: "AI Work" },
];

const WorksSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [selectedImage, setSelectedImage] = useState<typeof carPosters[0] | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const grid = gridRef.current;

    if (!section || !title || !grid) return;

    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(
        title,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: title,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Grid items animation
      const items = grid.querySelectorAll('.poster-item');
      gsap.fromTo(
        items,
        { opacity: 0, y: 50, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: grid,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="works"
      ref={sectionRef}
      className="relative w-full py-20 lg:py-32 bg-dark"
    >
      {/* Background elements */}
      <div className="absolute inset-0 bg-gradient-to-b from-dark via-dark-secondary/30 to-dark" />
      
      {/* Decorative line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-20 bg-gradient-to-b from-transparent via-neon/30 to-transparent" />

      <div className="relative z-10 w-full px-6 lg:px-12 xl:px-20">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div ref={titleRef} className="mb-12 lg:mb-16">
            <p className="font-mono text-xs tracking-[0.2em] text-neon uppercase mb-4">
              Portfolio
            </p>
            <h2 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-foreground mb-4">
              Selected <span className="text-neon">Works</span>
            </h2>
            <p className="text-muted-foreground text-base lg:text-lg max-w-2xl">
              Manually designed automotive posters driven by visual experimentation and graphic identity.
            </p>
          </div>

          {/* Poster Grid - 5 columns on desktop, 2 on mobile */}
          <div
            ref={gridRef}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 lg:gap-5"
          >
            {carPosters.map((poster) => (
              <div
                key={poster.id}
                className="poster-item group relative aspect-[3/4] rounded-lg overflow-hidden cursor-pointer card-shadow"
                onClick={() => setSelectedImage(poster)}
              >
                {/* Image */}
                <img
                  src={poster.src}
                  alt={poster.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />
                
                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-3 sm:p-4">
                  <p className="font-mono text-[10px] sm:text-xs text-neon uppercase tracking-wider mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                    {poster.category}
                  </p>
                  <h3 className="font-heading font-semibold text-sm sm:text-base text-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0 delay-75">
                    {poster.title}
                  </h3>
                </div>
                
                
                {/* Hover glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="absolute inset-0 shadow-neon" />
                </div>
                
                {/* Corner accent */}
                <div className="absolute top-2 right-2 w-2 h-2 bg-neon rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
          {/* Section Header */}
          <div ref={titleRef} className="mb-12 lg:mb-16">
          
            <h2 className="mt-16 font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-foreground mb-4">
              AI <span className="text-neon">Works</span>
            </h2>
            <p className="text-muted-foreground text-base lg:text-lg max-w-2xl">
              Concept posters created with AI tools, exploring new visual directions and creative workflows.
            </p>
          </div>

          {/* Poster Grid - 5 columns on desktop, 2 on mobile */}
          <div
            ref={gridRef}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 lg:gap-5"
          >
            {aiPosters.map((poster) => (
              <div
                key={poster.id}
                className="poster-item group relative aspect-[3/4] rounded-lg overflow-hidden cursor-pointer card-shadow"
                onClick={() => setSelectedImage(poster)}
              >
                {/* Image */}
                <img
                  src={poster.src}
                  alt={poster.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-dark/90 via-dark/20 to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300" />
                
                {/* Content */}
                <div className="absolute inset-0 flex flex-col justify-end p-3 sm:p-4">
                  <p className="font-mono text-[10px] sm:text-xs text-neon uppercase tracking-wider mb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                    {poster.category}
                  </p>
                  <h3 className="font-heading font-semibold text-sm sm:text-base text-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0 delay-75">
                    {poster.title}
                  </h3>
                </div>
                
                
                {/* Hover glow */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                  <div className="absolute inset-0 shadow-neon" />
                </div>
                
                {/* Corner accent */}
                <div className="absolute top-2 right-2 w-2 h-2 bg-neon rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
            ))}
          </div>
          {/* Bottom CTA */}
          <div className="mt-12 lg:mt-16 text-center">
            <p className="text-muted-foreground text-sm mb-4">
              Want to see more of my work?
            </p>
            <a
              href="https://displate.com/artist/PBoy?art=675ffb9ab5911"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-neon hover:text-foreground transition-colors font-medium"
            >
              Visit my Displate shop
              <ExternalLink size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-dark/95 backdrop-blur-lg flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 p-2 text-foreground hover:text-neon transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X size={28} />
          </button>
          
          <div
             className="relative mx-auto flex flex-col items-center"
    onClick={(e) => e.stopPropagation()}
  >
    {/* IMAGE */}
    <img
      src={selectedImage.src}
      alt={selectedImage.title}
      className="max-h-[85vh] aspect-[3/4] w-auto h-auto object-contain rounded-lg shadow-neon"
    />

    {/* TEXT */}
    <div className="mt-4 text-center">
      <p className="font-mono text-xs text-neon uppercase tracking-wider mb-1">
        {selectedImage.category}
              </p>
              <h3 className="font-heading font-semibold text-xl text-foreground">
                {selectedImage.title}
              </h3>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default WorksSection;
