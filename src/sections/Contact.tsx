import { useEffect, useRef, useState } from 'react';
import { Mail, Phone, MessageCircle, Send } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

const contactInfo = [
  {
    icon: Mail,
    label: '邮箱',
    value: 'frank@example.com',
    href: 'mailto:frank@example.com',
  },
  {
    icon: Phone,
    label: '电话',
    value: '+86 138 0000 0000',
    href: 'tel:+8613800000000',
  },
  {
    icon: MessageCircle,
    label: '微信',
    value: 'FrankMath',
    href: '#',
  },
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [dialogOpen, setDialogOpen] = useState(false);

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDialogOpen(true);
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="contact"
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
          >
            联系方式
          </span>
          <h2
            className={`section-title mt-4 mb-4 transition-all duration-700 ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-10'
            }`}
            style={{
              transitionDelay: '0.1s',
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            与我取得联系
          </h2>
          <p
            className={`text-gray-600 leading-relaxed transition-all duration-600 ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-8'
            }`}
            style={{
              transitionDelay: '0.3s',
              transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
            }}
          >
            如果您有任何问题或想要了解更多信息，欢迎随时与我联系。
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Contact Info */}
          <div
            className={`transition-all duration-700 ${
              isVisible
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 -translate-x-12'
            }`}
            style={{
              transitionDelay: '0.4s',
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <h3 className="text-xl font-serif font-semibold text-black mb-6">
              联系信息
            </h3>

            <div className="space-y-6">
              {contactInfo.map((item, index) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className={`group flex items-center gap-4 p-4 bg-[#f8f0e3] rounded-xl transition-all duration-500 hover:bg-[#d4a373] hover:shadow-lg ${
                      isVisible
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-8'
                    }`}
                    style={{
                      transitionDelay: `${0.5 + index * 0.1}s`,
                      transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                    }}
                  >
                    <div className="w-12 h-12 rounded-lg bg-white flex items-center justify-center group-hover:bg-white/20 transition-colors duration-300">
                      <Icon
                        size={22}
                        className="text-[#d4a373] group-hover:text-white transition-colors duration-300"
                      />
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 group-hover:text-white/80 transition-colors duration-300">
                        {item.label}
                      </div>
                      <div className="font-medium text-black group-hover:text-white transition-colors duration-300">
                        {item.value}
                      </div>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          {/* Contact Form */}
          <div
            className={`transition-all duration-700 ${
              isVisible
                ? 'opacity-100 translate-x-0'
                : 'opacity-0 translate-x-12'
            }`}
            style={{
              transitionDelay: '0.5s',
              transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            <h3 className="text-xl font-serif font-semibold text-black mb-6">
              发送消息
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  姓名
                </label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  placeholder="请输入您的姓名"
                  className="w-full px-4 py-3 border border-black/10 rounded-lg focus:outline-none focus:border-[#d4a373] focus:ring-2 focus:ring-[#d4a373]/20 transition-all duration-200"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  邮箱
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="请输入您的邮箱"
                  className="w-full px-4 py-3 border border-black/10 rounded-lg focus:outline-none focus:border-[#d4a373] focus:ring-2 focus:ring-[#d4a373]/20 transition-all duration-200"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  消息
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="请输入您想要咨询的内容"
                  rows={5}
                  className="w-full px-4 py-3 border border-black/10 rounded-lg focus:outline-none focus:border-[#d4a373] focus:ring-2 focus:ring-[#d4a373]/20 transition-all duration-200 resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full btn-primary group"
              >
                发送消息
                <Send
                  size={18}
                  className="ml-2 transition-transform duration-300 group-hover:translate-x-1"
                />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Success Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-serif">消息已发送</DialogTitle>
            <DialogDescription className="text-gray-600">
              感谢您的留言，我会尽快回复您。
            </DialogDescription>
          </DialogHeader>
          <div className="pt-4">
            <button
              onClick={() => setDialogOpen(false)}
              className="w-full px-5 py-3 bg-black text-white rounded-lg font-medium transition-all duration-300 hover:bg-[#d4a373]"
            >
              知道了
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
