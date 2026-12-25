import { defineField, defineType } from "sanity";

export const spaService = defineType({
  name: "spaService",
  title: "Dịch vụ Spa",
  type: "object",
  fields: [
    defineField({
      name: "title",
      title: "Tên dịch vụ",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "duration",
      title: "Thời lượng",
      type: "string",
      description: 'Ví dụ: "30 phút"',
    }),
    defineField({
      name: "price",
      title: "Giá hiển thị",
      type: "string",
      description: 'Ví dụ: "350.000 VNĐ". Để trống thì trang không hiện giá.',
    }),
    defineField({
      name: "desc",
      title: "Mô tả",
      type: "text",
    }),
    defineField({
      name: "suitableFor",
      title: "Đối tượng phù hợp",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "note",
      title: "Lưu ý",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "tags",
      title: "Thẻ",
      type: "array",
      of: [{ type: "string" }],
      options: { layout: "tags" },
    }),
    defineField({
      name: "image",
      title: "Ảnh",
      type: "image",
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: { title: "title", subtitle: "duration", media: "image" },
  },
});
