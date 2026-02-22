import { notFound } from 'next/navigation';
import { sanityFetch } from '@/sanity/lib/fetch';
import { PortableText } from '@portabletext/react';
import Navbar from '@/components/sections/Navbar';

export default async function NewsDetail({ params }: { params: Promise<{ slug: string, locale: string }> }) {
    const { slug, locale } = await params;

    const item = await sanityFetch<any>({
        query: `*[_type == "news" && slug.current == $slug][0]`,
        params: { slug },
        revalidate: 60
    });

    if (!item) {
        notFound();
    }

    return (
        <article className="min-h-screen pt-40 pb-20 bg-white">
            <Navbar />
            <div className="max-w-4xl mx-auto px-8">
                <div className="mb-12">
                    <div className="text-xs font-bold text-primary uppercase tracking-widest mb-4 inline-block px-3 py-1 bg-primary/5 rounded-full">
                        {item.category?.replace('-', ' ') || 'Regulatory Update'}
                    </div>
                    <h1 className="text-4xl md:text-6xl font-bold font-amiri text-gray-900 mb-6 leading-tight">
                        {item.title}
                    </h1>
                    <div className="flex items-center gap-4 text-sm font-bold text-gray-400">
                        <span>Published: {new Date(item._createdAt).toLocaleDateString()}</span>
                        <span className="w-1 h-1 bg-gray-300 rounded-full" />
                        <span>Muscat, Oman</span>
                    </div>
                </div>

                <div className="prose prose-lg max-w-none text-gray-600 font-cairo leading-relaxed mb-20">
                    <PortableText value={item.content} />
                </div>

                <div className="p-8 bg-gray-50 rounded-3xl border border-gray-100 flex items-center justify-between">
                    <div>
                        <p className="font-bold text-gray-900">Need clarification on this update?</p>
                        <p className="text-sm text-gray-500">Contact our consultants for specialized guidance.</p>
                    </div>
                    <a href="/contact" className="px-6 py-3 bg-primary text-white font-bold rounded-xl hover:bg-primary/90 transition-all">
                        Consult Now
                    </a>
                </div>
            </div>
        </article>
    );
}
