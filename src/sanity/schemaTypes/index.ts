import { type SchemaTypeDefinition } from 'sanity'
import { serviceType } from './service'
import { blogType } from './blog'
import { newsType } from './news'

export const schema: { types: SchemaTypeDefinition[] } = {
    types: [serviceType, blogType, newsType],
}
