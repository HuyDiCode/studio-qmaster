import {defineArrayMember, defineField, defineType} from 'sanity'

export const staticPage = defineType({
  name: 'staticPage',
  title: 'Static page',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {source: 'title'},
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'pageType',
      title: 'Page type',
      type: 'string',
      options: {
        layout: 'radio',
        list: [
          {title: 'Services', value: 'services'},
          {title: 'Projects', value: 'projects'},
          {title: 'About company', value: 'about'},
          {title: 'Other', value: 'other'},
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'heroImage', title: 'Hero image', type: 'imageWithAlt'}),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      of: [defineArrayMember({type: 'block'})],
    }),
    defineField({
      name: 'sections',
      title: 'Sections',
      type: 'array',
      of: [defineArrayMember({type: 'contentSection'})],
    }),
    defineField({name: 'seo', title: 'SEO', type: 'seo'}),
  ],
  preview: {
    select: {title: 'title', subtitle: 'pageType', media: 'heroImage'},
  },
})
