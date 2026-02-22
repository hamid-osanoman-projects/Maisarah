import { useTranslations } from 'next-intl';
import KeyTakeaways from '@/components/aeo/KeyTakeaways';
import { notFound } from 'next/navigation';
import { sanityFetch } from '@/sanity/lib/fetch';
import { PortableText } from '@portabletext/react';
import Image from 'next/image'; // 1. Import Next.js Image
import { urlFor } from '@/sanity/lib/image'; // 2. Import your helper

export default async function BlogPost({ params }: { params: Promise<{ slug: string, locale: string }> }) {
    const { slug, locale } = await params;

    const post = await sanityFetch<any>({
        query: `*[_type == "blog" && slug.current == $slug][0]`,
        params: { slug },
        revalidate: 60 
    });

    if (!post) {
        notFound();
    }

    return (
        <article className="max-w-4xl mx-auto py-32 px-8">
            <h1 className="text-4xl md:text-6xl font-bold font-amiri mb-8 text-accent">
                {post.title}
            </h1>
        
            <div className="prose prose-invert prose-gold max-w-none mb-12 opacity-80 leading-relaxed text-lg">
                <PortableText value={post.content} />
            </div>

            {post.keyTakeaways && <KeyTakeaways takeaways={post.keyTakeaways} />}
            
            <div>
                {/* 3. Optimized Image Implementation */}
                {post.featuredImage && (
                    <div className="relative w-full h-[400px] mb-8">
                        <Image 
                            src={urlFor(post.featuredImage).url()} 
                            alt={post.title} 
                            fill
                            priority // Loads this image faster as it's the main content
                            className="object-cover rounded-lg"
                        />
                    </div>
                )}
                
                <p className="text-sm opacity-50 mt-8">
                    Published on {new Date(post.publishedAt || post._createdAt).toLocaleDateString(locale, { 
                        year: 'numeric', 
                        month: 'long', 
                        day: 'numeric' 
                    })}
                </p>
            </div>

            <div className="mt-12 pt-12 border-t border-white/5">
                <p className="text-accent font-bold">Maisarah Auditing & Financial Consultancy</p>
                <p className="text-sm opacity-50">Expert Financial Advisors based in Muscat, Oman.</p>
            </div>
        </article>
    );
}