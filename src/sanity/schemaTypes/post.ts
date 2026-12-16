import { defineField, defineType } from "sanity";

export const postType = defineType({
    name: "post",
    type: "document",
    fields: [
        defineField({
            name: "title",
            type: "string"
        }),
        defineField({
        name: "slug",
        type: "slug",
        title: "slug",
        options: {
            source: "title",
            maxLength: 96,
            },
        }),
        defineField({
        name: "artists",
        title: "Artists",
        type: "array",
          of: [
            {
              type: "reference",
              to: [{ type: "artist"}],
            },
          ]
        }),
        defineField({
        name: 'openingDate',
        title: 'Opening Date',
        type: 'date',
        options: {
              dateFormat: 'MMM DD, YYYY'
            }
        }),
        defineField({
        name: "mainImage",
        type: "image",
        options: {
            hotspot: true,
        },
        fields: [
            {
            name: "alt",
            type: "string",
            title: "Alternative Text",
            },
        ],
        }),
      defineField({
      name: 'images',
      type: 'array',
      title: 'Images',
      of: [
        {
          type: 'image',
          options: {
            hotspot: true, // Enables focal point selection
          },
          fields: [
            {
              name: 'alt',
              type: 'string',
              title: 'Alternative text',
              description: 'Important for SEO and accessibility'
            },
            {
              name: 'caption',
              type: 'string',
              title: 'Caption'
            }
          ]
        }
      ],
    }),
        defineField({
            name: 'tags',
            type: 'array',
            title: 'Tags',
            of: [{type: 'string'}],
            options: {
                layout: 'tags'
            }
        }),
        defineField({
        name: "publishedAt",
        type: "datetime",
        }),
        defineField({
        name: "body",
        type: "blockContent",
        }),
    ]
})