import { defineField, defineType } from "sanity";

export const spaPage = defineType({
  name: "spaPage",
  title: "Trang Spa",
  type: "document",
  groups: [
    { name: "hero", title: "Hero", default: true },
    { name: "herbal", title: "Thảo dược" },
    { name: "team", title: "Đội ngũ" },
    { name: "services", title: "Liệu trình nổi bật" },
    { name: "menu", title: "Menu Spa" },
    { name: "quote", title: "Trích dẫn" },
  ],
  fields: [
    defineField({
      name: "heroImage",
      title: "Ảnh nền",
      type: "image",
      options: { hotspot: true },
      group: "hero",
    }),
    defineField({
      name: "heroTitle",
      title: "Tiêu đề",
      type: "string",
      group: "hero",
    }),
    defineField({
      name: "heroSubtitle",
      title: "Mô tả",
      type: "text",
      rows: 3,
      group: "hero",
    }),

    defineField({
      name: "herbalImage",
      title: "Ảnh",
      type: "image",
      options: { hotspot: true },
      group: "herbal",
    }),
    defineField({
      name: "herbalTitle",
      title: "Tiêu đề",
      type: "string",
      group: "herbal",
    }),
    defineField({
      name: "herbalBody",
      title: "Giới thiệu",
      type: "text",
      rows: 6,
      group: "herbal",
    }),
    defineField({
      name: "herbalIngredients",
      title: "Thảo dược chính",
      type: "array",
      of: [{ type: "string" }],
      group: "herbal",
    }),
    defineField({
      name: "herbalBenefits",
      title: "Công dụng",
      type: "text",
      rows: 4,
      group: "herbal",
    }),

    defineField({
      name: "teamImage",
      title: "Ảnh",
      type: "image",
      options: { hotspot: true },
      group: "team",
    }),
    defineField({
      name: "teamTitle",
      title: "Tiêu đề",
      type: "string",
      group: "team",
    }),
    defineField({
      name: "teamBody",
      title: "Nội dung",
      type: "text",
      rows: 6,
      group: "team",
    }),

    defineField({
      name: "services",
      title: "Liệu trình nổi bật",
      type: "array",
      of: [{ type: "spaService" }],
      group: "services",
    }),

    defineField({
      name: "priceList",
      title: "Menu Spa",
      type: "array",
      description: "Mỗi nhóm hiện thành một mục, bấm vào để xổ ra danh sách liệu trình.",
      of: [{ type: "priceListCategory" }],
      group: "menu",
    }),

    defineField({
      name: "quoteText",
      title: "Trích dẫn",
      type: "text",
      rows: 3,
      group: "quote",
    }),
    defineField({
      name: "quoteCite",
      title: "Nguồn trích dẫn",
      type: "string",
      group: "quote",
    }),
  ],
  preview: {
    prepare: () => ({ title: "Trang Spa" }),
  },
});
