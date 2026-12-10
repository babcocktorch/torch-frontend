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
      name: 'keepOffHomepage',
      title: 'Keep off the homepage',
      type: 'boolean',
      description:
        'For a run of event coverage. Every post with this tag stays out of the homepage feed and its blocks, but stays live at its own address, on this tag page, in search and in the sitemap. Tick "Show on homepage anyway" on a post to let that one through.',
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
