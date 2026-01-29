import { useEffect, useRef, useState } from 'react';

const stats = [
  { value: '3000+', label: '授课小时' },
  { value: '数百名', label: '帮助学生' },
  { value: '100%', label: '学生满意度' },
];

function AnimatedCounter({ value, suffix = '' }: { value: string; suffix?: string }) {
  const [displayValue, setDisplayValue] = useState('0');
  const [hasAnimated, setHasAnimated] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          
          // Extract numeric part
          const numericMatch = value.match(/[\d,]+/);
          if (!numericMatch) {
            setDisplayValue(value);
            return;
          }
          
          const targetNum = parseInt(numericMatch[0].replace(/,/g, ''));
          const duration = 1500;
          const startTime = Date.now();
          
          const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const currentNum = Math.floor(easeProgress * targetNum);
            
            setDisplayValue(currentNum.toLocaleString());
            
            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setDisplayValue(value);
            }
          };
          
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.5 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [value, hasAnimated]);

  return (
    <div ref={ref} className="text-3xl md:text-4xl font-serif font-semibold text-black">
      {displayValue}{suffix}
    </div>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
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

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-24 md:py-32 bg-[#f8f0e3] relative overflow-hidden"
    >
      {/* Decorative Line */}
      <div
        className={`absolute left-8 top-0 w-px bg-[#d4a373]/30 transition-all duration-1000 ${
          isVisible ? 'h-full' : 'h-0'
        }`}
        style={{ transitionDelay: '0.2s' }}
      />

      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image */}
          <div
            className={`relative transition-all duration-900 ${
              isVisible
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 -translate-x-16'
            }`}
            style={{
              transitionDelay: '0.3s',
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <div className="relative aspect-[3/4] max-w-md mx-auto lg:max-w-none">
              {/* Rotated Background Frame */}
              <div
                className="absolute -inset-3 bg-white rounded-2xl -z-10"
                style={{ transform: 'rotate(-2deg)' }}
              />
              
              <img
                src="/about-portrait.jpg"
                alt="关于 Frank"
                className="w-full h-full object-cover rounded-xl shadow-xl"
              />
            </div>
          </div>

          {/* Content */}
          <div>
            {/* Label */}
            <div
              className={`transition-all duration-600 ${
                isVisible
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-0 -translate-x-8'
              }`}
              style={{
                transitionDelay: '0.5s',
                transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              <span className="section-label">关于我</span>
            </div>

            {/* Title */}
            <h2
              className={`section-title mt-4 mb-6 transition-all duration-800 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-12'
              }`}
              style={{
                transitionDelay: '0.6s',
                transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              金融背景，教育热情
            </h2>

            {/* Body Text */}
            <div
              className={`space-y-4 text-gray-600 leading-relaxed transition-all duration-600 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-5'
              }`}
              style={{
                transitionDelay: '0.8s',
                transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
              }}
            >
              <p>
                我拥有同济大学金融硕士学位和特许金融分析师资格。在从事私募买方研究工作期间，
                我发现了自己对教育的热爱。现在，我将金融分析的严谨思维与数学教学相结合，
                帮助学生建立扎实的数学基础。
              </p>
              <p>
                我的教学理念很简单：理解概念，而非死记硬背。我相信每个学生都有学好数学的潜力，
                关键在于找到正确的学习方法。
              </p>
            </div>

            {/* Stats */}
            <div
              className={`grid grid-cols-3 gap-6 mt-10 transition-all duration-600 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-10'
              }`}
              style={{
                transitionDelay: '1s',
                transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {stats.map((stat, index) => (
                <div
                  key={stat.label}
                  className="text-center lg:text-left"
                  style={{
                    transitionDelay: `${1 + index * 0.1}s`,
                  }}
                >
                  <AnimatedCounter value={stat.value} />
                  <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
