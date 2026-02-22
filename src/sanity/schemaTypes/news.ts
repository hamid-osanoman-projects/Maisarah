import { defineType, defineField } from 'sanity'

export const newsType = defineType({
    name: 'news',
    title: 'News Update',
    type: 'document',
    fields: [
        defineField({
            name: 'title',
            title: 'Headlines (EN)',
            type: 'string',
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'slug',
            title: 'URL Slug',
            type: 'slug',
            options: {
                source: 'title',
            },
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'publishedAt',
            title: 'Release Date',
            type: 'datetime',
            initialValue: () => new Date().toISOString(),
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'summary',
            title: 'Teaser Text (Feed)',
            type: 'text',
            rows: 3,
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'content',
            title: 'Article Body',
            type: 'array',
            of: [{ type: 'block' }],
            validation: (Rule) => Rule.required(),
        }),
        defineField({
            name: 'category',
            title: 'Classification',
            type: 'string',
            options: {
                list: [
                    { title: 'Tax Authority Updates', value: 'tax-authority' },
                    { title: 'Corporate News', value: 'corporate' },
                    { title: 'Oman Regulation', value: 'regulation' },
                    { title: 'Financial Intelligence', value: 'intelligence' },
                ]
            },
            validation: (Rule) => Rule.required(),
        }),
    ],
})
