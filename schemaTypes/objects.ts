import {defineArrayMember, defineField, defineType} from 'sanity'

export const seo = defineType({
  name: 'seo',
  title: 'SEO',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'SEO title',
      type: 'string',
      validation: (rule) => rule.max(70).warning('Keep titles under 70 characters.'),
    }),
    defineField({
      name: 'description',
      title: 'SEO description',
      type: 'text',
      rows: 3,
      validation: (rule) => rule.max(160).warning('Keep descriptions under 160 characters.'),
    }),
    defineField({
      name: 'image',
      title: 'Social sharing image',
      type: 'image',
      options: {hotspot: true},
      fields: [
        defineField({
          name: 'alt',
          title: 'Alternative text',
          type: 'string',
          validation: (rule) => rule.required().warning('Alt text improves accessibility and SEO.'),
        }),
      ],
    }),
    defineField({
      name: 'noIndex',
      title: 'Hide from search engines',
      type: 'boolean',
      initialValue: false,
    }),
  ],
})

export const imageWithAlt = defineType({
  name: 'imageWithAlt',
  title: 'Image',
  type: 'image',
  options: {hotspot: true},
  fields: [
    defineField({
      name: 'alt',
      title: 'Alternative text',
      type: 'string',
      validation: (rule) => rule.required().warning('Describe this image for accessibility.'),
    }),
  ],
})

export const callToAction = defineType({
  name: 'callToAction',
  title: 'Call to action',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'linkType',
      title: 'Link type',
      type: 'string',
      initialValue: 'internal',
      options: {
        layout: 'radio',
        list: [
          {title: 'Internal path', value: 'internal'},
          {title: 'External URL', value: 'external'},
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'path',
      title: 'Internal path',
      type: 'string',
      description: 'Example: /products or /contact',
      hidden: ({parent}) => parent?.linkType !== 'internal',
      validation: (rule) =>
        rule.custom((value, context) => {
          const parent = context.parent as {linkType?: string} | undefined
          if (parent?.linkType !== 'internal') return true
          if (!value) return 'Internal path is required.'
          return value.startsWith('/') || 'Internal paths must start with /.'
        }),
    }),
    defineField({
      name: 'url',
      title: 'External URL',
      type: 'url',
      hidden: ({parent}) => parent?.linkType !== 'external',
      validation: (rule) =>
        rule.custom((value, context) => {
          const parent = context.parent as {linkType?: string} | undefined
          if (parent?.linkType !== 'external') return true
          return Boolean(value) || 'External URL is required.'
        }),
    }),
  ],
})

export const heroSlide = defineType({
  name: 'heroSlide',
  title: 'Hero slide',
  type: 'object',
  fields: [
    defineField({name: 'eyebrow', title: 'Eyebrow', type: 'string'}),
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'description', title: 'Description', type: 'text', rows: 3}),
    defineField({name: 'image', title: 'Image', type: 'imageWithAlt'}),
    defineField({name: 'callToAction', title: 'Call to action', type: 'callToAction'}),
    defineField({
      name: 'productLink',
      title: 'Featured product link',
      type: 'reference',
      to: [{type: 'product'}],
      description: 'Optional product destination for product-focused slides.',
    }),
  ],
  preview: {
    select: {title: 'title', media: 'image'},
  },
})

export const contentSection = defineType({
  name: 'contentSection',
  title: 'Content section',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'subtitle', title: 'Subtitle', type: 'string'}),
    defineField({
      name: 'body',
      title: 'Body',
      type: 'array',
      of: [defineArrayMember({type: 'block'})],
    }),
    defineField({name: 'image', title: 'Image', type: 'imageWithAlt'}),
    defineField({name: 'callToAction', title: 'Call to action', type: 'callToAction'}),
  ],
  preview: {
    select: {title: 'title', subtitle: 'subtitle', media: 'image'},
  },
})

export const projectService = defineType({
  name: 'projectService',
  title: 'Project service',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
    }),
  ],
  preview: {
    select: {title: 'title', subtitle: 'description'},
  },
})

export const projectReference = defineType({
  name: 'projectReference',
  title: 'Project reference',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
      rows: 3,
    }),
  ],
  preview: {
    select: {title: 'title', subtitle: 'description'},
  },
})

export const technicalDetail = defineType({
  name: 'technicalDetail',
  title: 'Technical detail',
  type: 'object',
  fields: [
    defineField({name: 'group', title: 'Group', type: 'string'}),
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'value',
      title: 'Value',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'unit', title: 'Unit', type: 'string'}),
  ],
  preview: {
    select: {label: 'label', value: 'value', unit: 'unit'},
    prepare({label, value, unit}) {
      return {title: label, subtitle: [value, unit].filter(Boolean).join(' ')}
    },
  },
})

export const downloadFile = defineType({
  name: 'downloadFile',
  title: 'Download file',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'file', title: 'File', type: 'file', validation: (rule) => rule.required()}),
  ],
})

export const socialLink = defineType({
  name: 'socialLink',
  title: 'Social link',
  type: 'object',
  fields: [
    defineField({
      name: 'label',
      title: 'Label',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'url', title: 'URL', type: 'url', validation: (rule) => rule.required()}),
  ],
})
