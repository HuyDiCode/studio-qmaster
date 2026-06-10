import type {StructureBuilder, StructureResolver} from 'sanity/structure'

const singleton = (S: StructureBuilder, type: string, title: string) =>
  S.listItem().title(title).child(S.document().schemaType(type).documentId(type).title(title))

const LISTED_TYPES = new Set([
  'siteSettings',
  'landingPage',
  'category',
  'product',
  'staticPage',
  'lead',
])

export const structure: StructureResolver = (S) =>
  S.list()
    .title('QMaster CMS')
    .items([
      singleton(S, 'siteSettings', 'Site settings'),
      singleton(S, 'landingPage', 'Landing page'),
      S.divider(),
      S.documentTypeListItem('category').title('Product categories'),
      S.documentTypeListItem('product').title('Products'),
      S.divider(),
      S.documentTypeListItem('staticPage').title('Static pages'),
      S.documentTypeListItem('lead').title('Quote and contact requests'),
      S.divider(),
      ...S.documentTypeListItems().filter((item) => !LISTED_TYPES.has(item.getId() ?? '')),
    ])
