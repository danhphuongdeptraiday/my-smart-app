import { defineArrayMember, defineField, defineType } from "sanity";

const homestayPhoto = defineArrayMember({
  name: "homestayPhoto",
  title: "Ảnh",
  type: "object",
  fields: [
    defineField({
      name: "image",
      title: "Ảnh",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "alt", title: "Mô tả ảnh", type: "string" }),
  ],
  preview: { select: { title: "alt", media: "image" } },
});

const MOSAIC_HINT =
  "Kéo thả để đổi thứ tự. Cứ 4 ảnh thành một cụm: ảnh 1 lớn nằm ngang, ảnh 2 nên là ảnh dọc, ảnh 3 và 4 nằm ngang.";

export const homestayPage = defineType({
  name: "homestayPage",
  title: "Trang Homestay",
  type: "document",
  groups: [
    { name: "hero", title: "Hero", default: true },
    { name: "room", title: "Phòng nghỉ" },
    { name: "amenities", title: "Tiện nghi" },
    { name: "outdoor", title: "Ban công & vườn" },
  ],
  fields: [
    defineField({
      name: "heroImage",
      title: "Ảnh nền",
      type: "image",
      options: { hotspot: true },
      group: "hero",
    }),
    defineField({ name: "heroTitle", title: "Tiêu đề", type: "string", group: "hero" }),
    defineField({ name: "heroSubtitle", title: "Mô tả", type: "text", rows: 3, group: "hero" }),

    defineField({ name: "roomTitle", title: "Tiêu đề", type: "string", group: "room" }),
    defineField({ name: "roomBody", title: "Nội dung", type: "text", rows: 4, group: "room" }),
    defineField({
      name: "roomPrice",
      title: "Giá phòng",
      description: "Để trống thì trang không hiện giá.",
      type: "string",
      group: "room",
    }),
    defineField({
      name: "roomPhotos",
      title: "Ảnh phòng",
      description: MOSAIC_HINT,
      type: "array",
      group: "room",
      of: [homestayPhoto],
    }),

    defineField({ name: "amenitiesTitle", title: "Tiêu đề", type: "string", group: "amenities" }),
    defineField({
      name: "amenities",
      title: "Danh sách tiện nghi",
      type: "array",
      group: "amenities",
      of: [{ type: "string" }],
    }),
    defineField({
      name: "amenityPhotos",
      title: "Ảnh tiện nghi",
      description: "Hiện 2 ảnh đầu tiên, nên dùng ảnh dọc.",
      type: "array",
      group: "amenities",
      of: [homestayPhoto],
    }),

    defineField({ name: "outdoorTitle", title: "Tiêu đề", type: "string", group: "outdoor" }),
    defineField({ name: "outdoorBody", title: "Nội dung", type: "text", rows: 4, group: "outdoor" }),
    defineField({
      name: "outdoorPhotos",
      title: "Ảnh ban công & vườn",
      description: MOSAIC_HINT,
      type: "array",
      group: "outdoor",
      of: [homestayPhoto],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Trang Homestay" }),
  },
});
