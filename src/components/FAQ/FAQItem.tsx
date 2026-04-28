// src/components/FAQ/FAQItem.tsx
import { ChevronRight } from 'lucide-react';

interface FAQItemProps {
  question: string;
  children: React.ReactNode;
}

export default function FAQItem({ question, children }: FAQItemProps) {
  return (
    <details className="group bg-white rounded-2xl border border-gray-200 overflow-hidden transition-all hover:border-primary/50">
      <summary className="flex items-center justify-between p-6 cursor-pointer list-none font-federo text-xl text-gray-900">
        <span>{question}</span>
        <ChevronRight className="w-5 h-5 text-gray-500 group-open:rotate-90 transition-transform" />
      </summary>
      <div className="px-6 pb-6">
        <p className="text-gray-700 font-federo leading-relaxed">{children}</p>
      </div>
    </details>
  );
}