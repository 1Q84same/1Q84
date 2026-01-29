import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current || !contentRef.current || !imageRef.current) return;
      
      const scrollY = window.scrollY;
      const sectionHeight = sectionRef.current.offsetHeight;
      const progress = Math.min(scrollY / sectionHeight, 1);
      
      // Parallax effects
      contentRef.current.style.transform = `translateY(${scrollY * 0.3}px)`;
      imageRef.current.style.transform = `translateY(${scrollY * -0.2}px)`;
      
      // Fade out
      sectionRef.current.style.opacity = `${1 - progress * 0.8}`;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToAbout = () => {
    const element = document.querySelector('#about');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-white"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, black 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* Floating Decorative Elements */}
      <div className="absolute top-[20%] left-[8%] w-16 h-16 rounded-full bg-[#d4a373]/10 float-animation" />
      <div className="absolute bottom-[25%] left-[15%] w-8 h-8 rounded-full bg-[#f8f0e3] float-animation" style={{ animationDelay: '2s' }} />
      <div className="absolute top-[30%] right-[45%] w-6 h-6 rounded-full bg-[#d4a373]/20 float-animation" style={{ animationDelay: '1s' }} />

      <div className="max-w-[1200px] mx-auto px-6 pt-24 pb-16 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
          {/* Content */}
          <div ref={contentRef} className="order-2 lg:order-1">
            {/* Label */}
            <div className="inline-block mb-6 overflow-hidden">
              <span
                className="section-label inline-block animate-slide-up"
                style={{ animationDelay: '0.4s', animationFillMode: 'both' }}
              >
                数学导师
              </span>
            </div>

            {/* Title */}
            <h1 className="section-title mb-6">
              <span className="block overflow-hidden">
                <span
                  className="inline-block animate-slide-up"
                  style={{ animationDelay: '0.5s', animationFillMode: 'both' }}
                >
                  用专业与热情，
                </span>
              </span>
              <span className="block overflow-hidden">
                <span
                  className="inline-block animate-slide-up"
                  style={{ animationDelay: '0.65s', animationFillMode: 'both' }}
                >
                  让数学变得简单
                </span>
              </span>
            </h1>

            {/* Description */}
            <p
              className="text-lg text-gray-600 leading-relaxed mb-8 max-w-lg animate-slide-up"
              style={{ animationDelay: '0.9s', animationFillMode: 'both' }}
            >
              我是 Frank，一名拥有金融硕士背景和3000+小时教学经验的数学导师。
              我专注于初高中数学教育，帮助数百名学生实现成绩突破。
            </p>

            {/* CTA Button */}
            <div
              className="animate-slide-up"
              style={{ animationDelay: '1.1s', animationFillMode: 'both' }}
            >
              <button onClick={scrollToAbout} className="btn-primary group">
                了解更多
                <ArrowRight
                  size={18}
                  className="ml-2 transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            </div>

            {/* Gold Accent Line */}
            <div
              className="mt-12 h-0.5 bg-[#d4a373] origin-left animate-[scaleX_0.8s_var(--ease-out-expo)_forwards]"
              style={{
                width: '80px',
                animationDelay: '1s',
                animationFillMode: 'both',
              }}
            />
          </div>

          {/* Image */}
          <div
            ref={imageRef}
            className="order-1 lg:order-2 relative animate-slide-in-right"
            style={{ animationDelay: '0.6s', animationFillMode: 'both' }}
          >
            <div className="relative aspect-[3/4] max-w-md mx-auto lg:max-w-none">
              {/* Image Frame */}
              <div className="absolute -inset-4 bg-[#f8f0e3] rounded-2xl -z-10" />
              
              {/* Main Image */}
              <img
                src="/hero-portrait.jpg"
                alt="Frank - 数学导师"
                className="w-full h-full object-cover rounded-xl shadow-2xl"
              />
              
              {/* Floating Stats Card */}
              <div
                className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-5 animate-slide-up"
                style={{ animationDelay: '1.3s', animationFillMode: 'both' }}
              >
                <div className="text-3xl font-serif font-semibold text-[#d4a373]">3000+</div>
                <div className="text-sm text-gray-500 mt-1">授课小时</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
