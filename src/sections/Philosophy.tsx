import { useEffect, useRef, useState } from 'react';
import { User, Lightbulb, Target } from 'lucide-react';

const philosophies = [
  {
    icon: User,
    title: '因材施教',
    description:
      '每个学生的学习方式和节奏都不同。我会根据学生的特点制定个性化的教学方案。',
  },
  {
    icon: Lightbulb,
    title: '理解优先',
    description:
      '死记硬背无法真正掌握数学。我注重培养学生的逻辑思维和问题解决能力。',
  },
  {
    icon: Target,
    title: '实战演练',
    description:
      '通过大量真题练习和错题分析，帮助学生在考试中取得优异成绩。',
  },
];

export default function Philosophy() {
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
      id="philosophy"
      ref={sectionRef}
      className="py-24 md:py-32 bg-white relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 2px 2px, black 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="max-w-[1200px] mx-auto px-6 relative">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span
            className={`section-label inline-block transition-all duration-500 ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-5'
            }`}
            style={{ transitionDelay: '0s' }}
          >
            教学理念
          </span>
          <h2
            className={`section-title mt-4 transition-all duration-700 ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
            style={{
              transitionDelay: '0.1s',
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            我的教学方法
          </h2>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {philosophies.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`group relative bg-white border border-black/10 rounded-2xl p-8 md:p-10 transition-all duration-800 hover:-translate-y-2 hover:shadow-xl hover:border-[#d4a373]/30 ${
                  isVisible
                    ? 'opacity-100'
                    : 'opacity-0'
                }`}
                style={{
                  transitionDelay: `${0.3 + index * 0.15}s`,
                  transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                  transform: isVisible
                    ? `translateY(${index * 40}px)`
                    : 'translateY(60px) rotateY(-90deg)',
                }}
              >
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-[#f8f0e3] flex items-center justify-center mb-6 group-hover:bg-[#d4a373] transition-colors duration-300">
                  <Icon
                    size={28}
                    className="text-[#d4a373] group-hover:text-white transition-colors duration-300 group-hover:rotate-[360deg]"
                    style={{ transition: 'color 0.3s, transform 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55)' }}
                  />
                </div>

                {/* Title */}
                <h3 className="text-xl font-serif font-semibold text-black mb-4">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed">
                  {item.description}
                </p>

                {/* Hover Accent */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#d4a373] rounded-b-2xl scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
              </div>
            );
          })}
        </div>

        {/* Connecting Lines (Desktop only) */}
        <div
          className={`hidden md:block absolute top-[55%] left-[33%] right-[33%] h-px bg-gradient-to-r from-transparent via-[#d4a373]/30 to-transparent transition-all duration-600 ${
            isVisible ? 'scale-x-100' : 'scale-x-0'
          }`}
          style={{
            transitionDelay: '0.8s',
            transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />
      </div>
    </section>
  );
}
