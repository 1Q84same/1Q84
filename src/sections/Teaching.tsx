import { useEffect, useRef, useState } from 'react';

const teachingAreas = [
  {
    title: '初中数学',
    description:
      '代数基础、几何入门、函数概念。帮助学生建立扎实的数学基础，培养数学思维。',
  },
  {
    title: '高中数学',
    description:
      '函数与导数、三角函数、数列、立体几何、概率统计。针对高考重点难点进行专项突破。',
  },
  {
    title: '竞赛数学',
    description:
      '为有志于参加数学竞赛的学生提供进阶培训，拓展数学思维，提升解题技巧。',
  },
];

export default function Teaching() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // Ken Burns effect for image
  useEffect(() => {
    if (!imageRef.current) return;
    
    let scale = 1;
    let rafId: number;
    let direction = 1;
    
    const animate = () => {
      scale += 0.0002 * direction;
      if (scale >= 1.08) direction = -1;
      if (scale <= 1) direction = 1;
      
      if (imageRef.current) {
        imageRef.current.style.transform = `scale(${scale})`;
      }
      
      rafId = requestAnimationFrame(animate);
    };
    
    if (isVisible) {
      rafId = requestAnimationFrame(animate);
    }
    
    return () => cancelAnimationFrame(rafId);
  }, [isVisible]);

  return (
    <section
      id="teaching"
      ref={sectionRef}
      className="py-24 md:py-32 bg-white relative overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1">
            {/* Label */}
            <span
              className={`section-label inline-block transition-all duration-500 ${
                isVisible
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-0 -translate-x-8'
              }`}
              style={{ transitionDelay: '0.2s' }}
            >
              教学方向
            </span>

            {/* Title */}
            <h2
              className={`section-title mt-4 mb-8 transition-all duration-700 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{
                transitionDelay: '0.3s',
                transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              专注初高中数学
            </h2>

            {/* Teaching Area Cards */}
            <div className="space-y-0">
              {teachingAreas.map((area, index) => (
                <div
                  key={area.title}
                  className={`group relative py-6 border-b border-black/10 transition-all duration-600 ${
                    isVisible
                      ? 'opacity-100 translate-x-0'
                      : 'opacity-0 -translate-x-12'
                  }`}
                  style={{
                    transitionDelay: `${0.5 + index * 0.15}s`,
                    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  {/* Left Border Accent */}
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#d4a373] scale-y-0 group-hover:scale-y-100 transition-transform duration-250 origin-top" />
                  
                  {/* Content */}
                  <div className="pl-0 group-hover:pl-5 transition-all duration-250">
                    <h3 className="text-xl font-serif font-semibold text-black mb-2 group-hover:text-[#d4a373] transition-colors duration-200">
                      {area.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {area.description}
                    </p>
                  </div>

                  {/* Separator Line Animation */}
                  <div
                    className={`absolute bottom-0 left-0 right-0 h-px bg-black/10 transition-transform duration-400 origin-left ${
                      isVisible ? 'scale-x-100' : 'scale-x-0'
                    }`}
                    style={{
                      transitionDelay: `${0.7 + index * 0.2}s`,
                      transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div
            className={`order-1 lg:order-2 relative transition-all duration-1000 ${
              isVisible ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
            }`}
            style={{
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <div className="relative aspect-[3/4] max-w-md mx-auto lg:max-w-none overflow-hidden rounded-2xl">
              {/* Image with Ken Burns Effect */}
              <div ref={imageRef} className="w-full h-full">
                <img
                  src="/teaching-portrait.jpg"
                  alt="教学方向"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Gradient Overlay */}
              <div
                className={`absolute inset-0 bg-gradient-to-t from-black/20 to-transparent transition-opacity duration-800 ${
                  isVisible ? 'opacity-100' : 'opacity-0'
                }`}
                style={{ transitionDelay: '0.3s' }}
              />
            </div>

            {/* Decorative Element */}
            <div
              className={`absolute -bottom-4 -right-4 w-24 h-24 bg-[#f8f0e3] rounded-xl -z-10 transition-all duration-600 ${
                isVisible
                  ? 'opacity-100 translate-x-0 translate-y-0'
                  : 'opacity-0 translate-x-4 translate-y-4'
              }`}
              style={{ transitionDelay: '0.8s' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
