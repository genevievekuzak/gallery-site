import { defineField, defineType } from "sanity";

export const artistType = defineType({
    name: "artist",
    type: "document",
    title: "Artists",
    fields: [
        defineField({
            name: "name",
            type: "string",
            validation: (Rule) => Rule.required(),
        }),
        defineField({
        name: "slug",
        type: "slug",
        options: {
            source: "name",
            maxLength: 96,
        },
        }),
        defineField({
        name: "bio",
        type: "array",
        of: [
            {
            type: "block",
            styles: [{ title: "Normal", value: "normal" }],
            lists: [],
            },
        ],
        }),

    ]
})