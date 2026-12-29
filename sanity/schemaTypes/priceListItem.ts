import { defineField, defineType } from "sanity";

export const priceListItem = defineType({
  name: "priceListItem",
  title: "Mục trong bảng giá",
  type: "object",
  fields: [
    defineField({
      name: "name",
      title: "Tên liệu trình",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "desc",
      title: "Mô tả",
      type: "text",
      rows: 3,
    }),
    defineField({
      name: "duration",
      title: "Thời lượng",
      type: "string",
      description: 'Ví dụ: "75 – 90 phút"',
    }),
    defineField({
      name: "price",
      title: "Giá hiển thị",
      type: "string",
      description: 'Ví dụ: "350.000 VNĐ". Để trống thì trang không hiện giá.',
    }),
  ],
  preview: {
    select: { title: "name", subtitle: "duration" },
  },
});
