import {defineArrayMember, defineField, defineType} from 'sanity'

export const lead = defineType({
  name: 'lead',
  title: 'Quote and contact request',
  type: 'document',
  fields: [
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      initialValue: 'new',
      options: {
        layout: 'radio',
        list: [
          {title: 'New', value: 'new'},
          {title: 'Contacted', value: 'contacted'},
          {title: 'Closed', value: 'closed'},
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'requestType',
      title: 'Request type',
      type: 'string',
      options: {
        layout: 'radio',
        list: [
          {title: 'Selected products quote', value: 'productQuote'},
          {title: 'General consultation', value: 'generalConsultation'},
        ],
      },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'fullName',
      title: 'Full name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'email',
      title: 'Email',
      type: 'string',
      validation: (rule) => rule.email().required(),
    }),
    defineField({
      name: 'phone',
      title: 'Phone',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({name: 'businessType', title: 'Business type', type: 'string'}),
    defineField({name: 'companyName', title: 'Company name', type: 'string'}),
    defineField({name: 'message', title: 'Message', type: 'text', rows: 4}),
    defineField({
      name: 'products',
      title: 'Requested products',
      type: 'array',
      of: [defineArrayMember({type: 'reference', to: [{type: 'product'}]})],
    }),
  ],
  preview: {
    select: {title: 'fullName', subtitle: 'email'},
  },
})
