import {defineField, defineType} from 'sanity'
import {AUTHOR_ROLES} from './taxonomy'

export default defineType({
  name: 'Author',
  title: 'Authors',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Name',
      type: 'string',
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: 'displayName',
      title: 'Byline name',
      type: 'string',
      description:
        'The name printed in bylines, e.g. "Kachi Obata" for O. "Kachi" Obata. Leave empty to use Name.',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 96,
      },
    }),
    defineField({
      name: 'role',
      title: 'Role',
      type: 'string',
      description:
        'The board this person writes for, shown in every byline as "By [Name], [Role]". It stays the same across their pieces; masthead titles go in the bio. Leave empty for collective bylines such as the Editorial Board.',
      options: {
        list: AUTHOR_ROLES.map((role) => ({title: role, value: role})),
      },
    }),
    defineField({
      name: 'image',
      title: 'Image',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'bio',
      title: 'Bio',
      type: 'array',
      of: [
        {
          title: 'Block',
          type: 'block',
          styles: [{title: 'Normal', value: 'normal'}],
          lists: [],
        },
      ],
    }),
  ],
  preview: {
    select: {
      title: 'name',
      subtitle: 'role',
      media: 'image',
    },
  },
})
