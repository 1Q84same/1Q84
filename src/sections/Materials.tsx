import { useEffect, useRef, useState } from 'react';
import { FileText, Download } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';

const materials = [
  {
    title: '初中数学讲义',
    type: 'PDF',
    description:
      '涵盖初中数学所有知识点的详细讲义，包含例题解析和练习题。',
    size: '2.5 MB',
  },
  {
    title: '高中数学公式手册',
    type: 'PDF',
    description:
      '收录高中数学所有重要公式和定理，方便学生随时查阅复习。',
    size: '1.8 MB',
  },
  {
    title: '高考模拟试卷',
    type: 'PDF',
    description:
      '精选历年高考真题和模拟题，帮助学生熟悉考试题型和难度。',
    size: '4.2 MB',
  },
];

export default function Materials() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [selectedMaterial, setSelectedMaterial] = useState<typeof materials[0] | null>(null);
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

  const handleDownload = (material: typeof materials[0]) => {
    setSelectedMaterial(material);
    setDialogOpen(true);
  };

  return (
    <section
      id="materials"
      ref={sectionRef}
      className="py-24 md:py-32 bg-[#f8f0e3] relative overflow-hidden"
    >
      <div className="max-w-[1200px] mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span
            className={`section-label inline-block transition-all duration-500 ${
              isVisible
                ? 'opacity-100 translate-y-0'
                : 'opacity-0 translate-y-5'
            }`}
          >
            教学资料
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
            免费学习资源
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
            我整理了多年的教学资料，包括讲义、习题集和模拟试卷，供学生免费下载使用。
          </p>
        </div>

        {/* Material Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {materials.map((material, index) => (
            <div
              key={material.title}
              className={`group bg-white border border-black/10 rounded-xl p-8 transition-all duration-700 hover:-translate-y-2 hover:shadow-xl hover:border-[#d4a373]/30 ${
                isVisible
                  ? 'opacity-100 translate-y-0'
                  : 'opacity-0 translate-y-16'
              }`}
              style={{
                transitionDelay: `${0.4 + index * 0.15}s`,
                transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
              }}
            >
              {/* File Icon */}
              <div className="w-14 h-14 rounded-xl bg-[#f8f0e3] flex items-center justify-center mb-6 group-hover:bg-[#d4a373] transition-colors duration-300">
                <FileText
                  size={28}
                  className="text-[#d4a373] group-hover:text-white transition-colors duration-300"
                />
              </div>

              {/* Title */}
              <h3 className="text-xl font-serif font-semibold text-black mb-2">
                {material.title}
              </h3>

              {/* File Type & Size */}
              <div className="flex items-center gap-3 mb-4 text-sm text-gray-500">
                <span className="px-2 py-1 bg-gray-100 rounded text-xs font-medium">
                  {material.type}
                </span>
                <span>{material.size}</span>
              </div>

              {/* Description */}
              <p className="text-gray-600 leading-relaxed mb-6">
                {material.description}
              </p>

              {/* Download Button */}
              <button
                onClick={() => handleDownload(material)}
                className="inline-flex items-center justify-center w-full px-5 py-3 bg-black text-white rounded-lg font-medium transition-all duration-300 hover:bg-[#d4a373] hover:scale-[1.02] group/btn"
              >
                <Download size={18} className="mr-2 transition-transform duration-300 group-hover/btn:translate-y-0.5" />
                下载资料
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Download Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-serif">资料下载</DialogTitle>
            <DialogDescription className="text-gray-600">
              您即将下载《{selectedMaterial?.title}》
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="flex items-center gap-4 p-4 bg-[#f8f0e3] rounded-lg">
              <FileText size={32} className="text-[#d4a373]" />
              <div>
                <div className="font-medium text-black">{selectedMaterial?.title}</div>
                <div className="text-sm text-gray-500">
                  {selectedMaterial?.type} · {selectedMaterial?.size}
                </div>
              </div>
            </div>
            <p className="text-sm text-gray-500">
              由于这是演示网站，下载功能暂未开放。如需获取资料，请通过联系方式与我取得联系。
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDialogOpen(false)}
                className="flex-1 px-5 py-3 bg-black text-white rounded-lg font-medium transition-all duration-300 hover:bg-[#d4a373]"
              >
                知道了
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
}
