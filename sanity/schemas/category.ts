import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'Category',
  title: 'Tags',
  description:
    'Tags group coverage and get a /tags page. They do not decide where a post appears; the section field does.',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'title',
        maxLength: 96,
      },
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
    }),
    defineField({
      name: 'artsBlock',
      title: 'Block on the Arts page',
      type: 'boolean',
      description:
        'Give this tag its own block on the Arts page. Tick two at most; the rest stay reachable from the sub-navigation.',
    }),
  ],
})
