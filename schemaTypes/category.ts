import { defineField, defineType } from 'sanity'

export const category = defineType({
  name: 'category',
  title: 'Product category',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'order',
      title: 'Sort order',
      type: 'number',
      initialValue: 0,
      description: 'Lower numbers appear first.',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: { source: 'title' },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'level',
      title: 'Category level',
      type: 'string',
      options: {
        layout: 'radio',
        list: [
          { title: 'Main family', value: 'family' },
          { title: 'Group', value: 'group' },
          { title: 'Final product type', value: 'type' },
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'parent',
      title: 'Parent category',
      type: 'reference',
      to: [{ type: 'category' }],
      description: 'Use this to build F > F1/F2 > F2.n > F2.n.n category trees.',
    }),
    defineField({ name: 'description', title: 'Description', type: 'text', rows: 3 }),
    defineField({ name: 'image', title: 'Image', type: 'imageWithAlt' }),
    defineField({ name: 'seo', title: 'SEO', type: 'seo' }),
  ],
  preview: {
    select: { title: 'title', subtitle: 'level', media: 'image', order: 'order' },
    prepare({title, subtitle, media, order}) {
      return {
        title,
        subtitle: [order != null ? `#${order}` : '', subtitle].filter(Boolean).join(' · '),
        media,
      }
    },
  },
})
