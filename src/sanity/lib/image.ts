import createImageUrlBuilder from '@sanity/image-url'
import { client } from './client'

// Get the project details from your existing client
const builder = createImageUrlBuilder(client)

export const urlFor = (source: any) => {
    // This returns the builder object so you can chain methods like .width() or .blur()
    return builder.image(source)
}