import { client } from './client'

export async function sanityFetch<QueryResponse>({
    query,
    params = {},
    revalidate = 3600, // default 1 hour
}: {
    query: string
    params?: any
    revalidate?: number | false
}) {
    return client.fetch<QueryResponse>(query, params, {
        next: {
            revalidate: revalidate,
        },
    })
}
