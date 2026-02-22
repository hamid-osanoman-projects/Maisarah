import { sanityFetch } from '@/sanity/lib/fetch';
import Navbar from '@/components/sections/Navbar';
import NewsListingClient from '@/components/sections/NewsListingClient';

export default async function NewsListing() {
    const news = await sanityFetch<any[]>({
        query: `*[_type == "news"] | order(publishedAt desc) {
      title,
      "slug": slug.current,
      publishedAt,
      summary,
      category
    }`,
        revalidate: 60
    });

    return (
        <>
            <Navbar />
            <NewsListingClient news={news} />
        </>
    );
}
