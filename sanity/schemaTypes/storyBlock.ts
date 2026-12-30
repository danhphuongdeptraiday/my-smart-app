import { defineField, defineType } from "sanity";

export const storyBlock = defineType({
  name: "storyBlock",
  title: "Đoạn câu chuyện",
  type: "object",
  fields: [
    defineField({
      name: "label",
      title: "Nhãn chủ đề",
      type: "string",
      description: 'Ví dụ: "Spa"',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "body",
      title: "Nội dung",
      type: "text",
      rows: 6,
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "image",
      title: "Ảnh (tuỳ chọn)",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "link",
      title: "Trang liên kết",
      type: "string",
      options: {
        list: [
          { title: "Spa", value: "/spa" },
          { title: "Nhà hàng", value: "/restaurant" },
          { title: "Homestay", value: "/homestay" },
        ],
      },
    }),
  ],
  preview: {
    select: { title: "label", media: "image" },
  },
});
