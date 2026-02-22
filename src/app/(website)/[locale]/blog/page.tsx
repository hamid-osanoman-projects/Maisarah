import { Link } from '@/i18n/routing';
import { sanityFetch } from '@/sanity/lib/fetch';
import Navbar from '@/components/sections/Navbar';

export default async function BlogListing() {
    // Fetch all blog posts from Sanity
    const blogs = await sanityFetch<any[]>({
        query: `*[_type == "blog"] | order(_createdAt desc) {
      title,
      "slug": slug.current,
      _createdAt,
      "excerpt": seo.metaDescription
    }`,
        revalidate: 60
    });

    return (
        <div className="min-h-screen py-32 px-8">
            <Navbar />
            <div className="max-w-4xl mx-auto">
                <h1 className="text-5xl font-bold font-amiri mb-12 text-accent">Latest Insights</h1>

                {blogs.length === 0 ? (
                    <div className="text-center py-20 opacity-50">
                        <p>No blog posts found. Add them in the Admin Panel to see them here.</p>
                    </div>
                ) : (
                    <div className="space-y-8">
                        {blogs.map((b) => (
                            <Link
                                key={b.slug}
                                href={`/blog/${b.slug}`}
                                className="block p-8 bg-primary-light border border-white/5 rounded-3xl hover:border-accent/40 transition-all"
                            >
                                <span className="text-sm opacity-50 mb-4 block">
                                    {new Date(b._createdAt).toLocaleDateString('en-US', {
                                        year: 'numeric',
                                        month: 'short',
                                        day: 'numeric'
                                    })}
                                </span>
                                <h2 className="text-3xl font-bold mb-4">{b.title}</h2>
                                <p className="opacity-70 leading-relaxed line-clamp-2">
                                    {b.excerpt || 'Discover the latest financial insights and regulatory updates for the Oman market...'}
                                </p>
                                <div className="mt-6 text-accent font-bold flex items-center gap-2">
                                    Read Full Insight <span>&rarr;</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
