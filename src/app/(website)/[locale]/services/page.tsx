import { sanityFetch } from '@/sanity/lib/fetch';
import Navbar from '@/components/sections/Navbar';
import ServicesListingClient from '@/components/sections/ServicesListingClient';

export default async function ServicesListing() {
    // Fetch all services from Sanity
    const services = await sanityFetch<any[]>({
        query: `*[_type == "service"] | order(title asc) {
      title,
      "slug": slug.current,
      icon,
      "description": seo.metaDescription
    }`,
        revalidate: 60
    });

    return (
        <>
            <Navbar />
            <ServicesListingClient services={services} />
        </>
    );
}
