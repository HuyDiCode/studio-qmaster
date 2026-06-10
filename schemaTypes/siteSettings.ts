import {defineArrayMember, defineField, defineType} from 'sanity'

export const siteSettings = defineType({
  name: 'siteSettings',
  title: 'Site settings',
  type: 'document',
  groups: [
    {name: 'brand', title: 'Brand'},
    {name: 'contact', title: 'Contact'},
    {name: 'navigation', title: 'Navigation'},
    {name: 'seo', title: 'SEO'},
  ],
  fields: [
    defineField({
      name: 'siteTitle',
      title: 'Site title',
      type: 'string',
      initialValue: 'QMaster',
      group: 'brand',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'logo', title: 'Logo', type: 'imageWithAlt', group: 'brand'}),
    defineField({
      name: 'brandColors',
      title: 'Brand colors',
      type: 'object',
      group: 'brand',
      fields: [
        defineField({
          name: 'primary',
          title: 'Primary',
          type: 'string',
          initialValue: '#114d8c',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'accent',
          title: 'Accent',
          type: 'string',
          initialValue: '#bfd731',
          validation: (rule) => rule.required(),
        }),
        defineField({
          name: 'background',
          title: 'Background',
          type: 'string',
          initialValue: '#ffffff',
          validation: (rule) => rule.required(),
        }),
      ],
    }),
    defineField({
      name: 'fontFamily',
      title: 'Font family',
      type: 'string',
      initialValue: 'UTM Avo',
      group: 'brand',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'address',
      title: 'Address',
      type: 'string',
      initialValue: '149C Truong Dinh, phuong Nhieu Loc, TP HCM',
      group: 'contact',
    }),
    defineField({
      name: 'phone',
      title: 'Phone',
      type: 'string',
      initialValue: '0931613788',
      group: 'contact',
    }),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      initialValue: 'nguyenhainam17052004@gmail.com',
      group: 'contact',
      validation: (rule) => rule.email(),
    }),
    defineField({name: 'mapUrl', title: 'Google Maps URL', type: 'url', group: 'contact'}),
    defineField({
      name: 'socialLinks',
      title: 'Social links',
      type: 'array',
      group: 'contact',
      of: [defineArrayMember({type: 'socialLink'})],
    }),
    defineField({
      name: 'mainNavigation',
      title: 'Main navigation',
      type: 'array',
      group: 'navigation',
      of: [defineArrayMember({type: 'callToAction'})],
      initialValue: [
        {label: 'San pham', linkType: 'internal', path: '/products'},
        {label: 'Dich vu', linkType: 'internal', path: '/services'},
        {label: 'Du an', linkType: 'internal', path: '/projects'},
        {label: 'Ve cong ty', linkType: 'internal', path: '/about'},
        {label: 'Lien he', linkType: 'internal', path: '/contact'},
      ],
    }),
    defineField({name: 'seo', title: 'Default SEO', type: 'seo', group: 'seo'}),
  ],
  preview: {
    prepare() {
      return {title: 'Site settings'}
    },
  },
})
