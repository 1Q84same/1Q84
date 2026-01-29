import { useEffect, useRef, useState } from 'react';

const quickLinks = [
  { name: '首页', href: '#hero' },
  { name: '关于我', href: '#about' },
  { name: '教学资料', href: '#materials' },
  { name: '联系方式', href: '#contact' },
];

const contactLinks = [
  { name: 'frank@example.com', href: 'mailto:frank@example.com' },
  { name: '+86 138 0000 0000', href: 'tel:+8613800000000' },
  { name: '微信: FrankMath', href: '#' },
];

export default function Footer() {
  const footerRef = useRef<HTMLElement>(null);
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

    if (footerRef.current) {
      observer.observe(footerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      ref={footerRef}
      className="bg-black text-white py-16 md:py-20"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div
            className={`transition-all duration-600 ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
            style={{
              transitionDelay: '0s',
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <a
              href="#hero"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#hero');
              }}
              className="font-serif text-2xl font-semibold text-white hover:text-[#d4a373] transition-colors duration-200"
            >
              Frank
            </a>
            <p className="mt-4 text-gray-400 leading-relaxed max-w-xs">
              专业数学导师，致力于帮助学生建立扎实的数学基础，培养数学思维。
            </p>
          </div>

          {/* Quick Links */}
          <div
            className={`transition-all duration-600 ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
            style={{
              transitionDelay: '0.1s',
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-4">
              快速链接
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li
                  key={link.name}
                  className={`transition-all duration-400 ${
                    isVisible
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-5'
                  }`}
                  style={{
                    transitionDelay: `${0.2 + index * 0.05}s`,
                    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-gray-400 hover:text-[#d4a373] hover:translate-x-1 inline-block transition-all duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div
            className={`transition-all duration-600 ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
            style={{
              transitionDelay: '0.2s',
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-4">
              联系方式
            </h4>
            <ul className="space-y-3">
              {contactLinks.map((link, index) => (
                <li
                  key={link.name}
                  className={`transition-all duration-400 ${
                    isVisible
                      ? 'opacity-100 translate-y-0'
                      : 'opacity-0 translate-y-5'
                  }`}
                  style={{
                    transitionDelay: `${0.3 + index * 0.05}s`,
                    transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                  }}
                >
                  <a
                    href={link.href}
                    className="text-gray-400 hover:text-[#d4a373] hover:translate-x-1 inline-block transition-all duration-200"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div
          className={`h-px bg-white/10 mb-8 transition-transform duration-600 origin-left ${
            isVisible ? 'scale-x-100' : 'scale-x-0'
          }`}
          style={{
            transitionDelay: '0.45s',
            transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        />

        {/* Bottom Bar */}
        <div
          className={`flex flex-col md:flex-row justify-between items-center gap-4 transition-all duration-500 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
          style={{ transitionDelay: '0.5s' }}
        >
          <p className="text-gray-500 text-sm">
            © 2024 Frank. 保留所有权利。
          </p>
          <p className="text-gray-500 text-sm">
            用心教学，助力成长
          </p>
        </div>
      </div>
    </footer>
  );
}
