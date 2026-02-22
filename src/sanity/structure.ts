import type { StructureResolver } from 'sanity/structure'

export const structure: StructureResolver = (S) =>
  S.list()
    .title('Maisarah Content')
    .items([
      S.documentTypeListItem('service').title('Services Catalog'),
      S.documentTypeListItem('news').title('News & Updates'),
      S.documentTypeListItem('blog').title('Blog Posts (Insights)'),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (item) => item.getId() && !['service', 'blog', 'news'].includes(item.getId()!),
      ),
    ])
