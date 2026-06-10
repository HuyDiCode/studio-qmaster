import {defineArrayMember, defineField, defineType} from 'sanity'

export const landingPage = defineType({
  name: 'landingPage',
  title: 'Landing page',
  type: 'document',
  groups: [
    {name: 'hero', title: 'Hero'},
    {name: 'content', title: 'Content'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({
      name: 'title',
      title: 'Internal title',
      type: 'string',
      initialValue: 'Homepage',
      group: 'hero',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'heroSlides',
      title: 'Hero banner slides',
      type: 'array',
      group: 'hero',
      of: [defineArrayMember({type: 'heroSlide'})],
      validation: (rule) => rule.min(1).warning('Add at least one slide for the homepage hero.'),
    }),
    defineField({
      name: 'intro',
      title: 'Intro section',
      type: 'contentSection',
      group: 'content',
    }),
    defineField({
      name: 'featuredCategories',
      title: 'Featured categories',
      type: 'array',
      group: 'content',
      of: [defineArrayMember({type: 'reference', to: [{type: 'category'}]})],
    }),
    defineField({
      name: 'featuredProducts',
      title: 'Featured products carousel',
      type: 'array',
      group: 'content',
      of: [defineArrayMember({type: 'reference', to: [{type: 'product'}]})],
    }),
    defineField({
      name: 'sections',
      title: 'Additional content sections',
      type: 'array',
      group: 'content',
      of: [defineArrayMember({type: 'contentSection'})],
    }),
    defineField({name: 'seo', title: 'SEO', type: 'seo', group: 'seo'}),
  ],
  preview: {
    prepare() {
      return {title: 'Landing page'}
    },
  },
})
