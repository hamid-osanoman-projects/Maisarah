import { notFound } from 'next/navigation';
import { sanityFetch } from '@/sanity/lib/fetch';
import Navbar from '@/components/sections/Navbar';
import ServiceDetailClient from '@/components/sections/ServiceDetailClient';

export default async function ServicePage({ params }: { params: Promise<{ slug: string, locale: string }> }) {
    const { slug, locale } = await params;

    const data = await sanityFetch<any>({
        query: `*[_type == "service" && slug.current == $slug][0]`,
        params: { slug },
        revalidate: 60
    });

    if (!data) {
        notFound();
    }

    return (
        <>
            <Navbar />
            <ServiceDetailClient data={data} locale={locale} />
        </>
    );
}
