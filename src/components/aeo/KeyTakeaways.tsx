'use client';

import { useTranslations } from 'next-intl';
import { Lightbulb } from 'lucide-react';

interface QA {
    question: string;
    answer: string;
}

interface KeyTakeawaysProps {
    takeaways: QA[];
}

export default function KeyTakeaways({ takeaways }: KeyTakeawaysProps) {
    if (!takeaways || takeaways.length === 0) return null;

    const jsonLd = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": takeaways.map((item) => ({
            "@type": "Question",
            "name": item.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": item.answer
            }
        }))
    };

    return (
        <section className="my-10 p-6 bg-accent/5 border border-accent/20 rounded-2xl">
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
            />

            <div className="flex items-center gap-2 mb-6 text-accent">
                <Lightbulb size={24} />
                <h2 className="text-2xl font-bold font-amiri">Key Takeaways & FAQ</h2>
            </div>

            <div className="space-y-6">
                {takeaways.map((item, index) => (
                    <div key={index} className="border-b border-white/5 pb-4 last:border-0">
                        <h3 className="text-lg font-bold mb-2 text-white/90">{item.question}</h3>
                        <p className="opacity-70 text-sm leading-relaxed">{item.answer}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
