import { defineArrayMember, defineField, defineType } from "sanity";

// One photographed menu page, shared by the food and drink galleries.
const menuGalleryItem = defineArrayMember({
  name: "menuGalleryItem",
  title: "Trang menu",
  type: "object",
  fields: [
    defineField({
      name: "image",
      title: "Ảnh",
      type: "image",
      options: { hotspot: true },
      validation: (rule) => rule.required(),
    }),
    defineField({ name: "name", title: "Tên trang", type: "string" }),
  ],
  preview: { select: { title: "name", media: "image" } },
});

export const nhaHangPage = defineType({
  name: "nhaHangPage",
  title: "Trang Nhà hàng",
  type: "document",
  groups: [
    { name: "hero", title: "Hero", default: true },
    { name: "intro", title: "Giới thiệu" },
    { name: "space", title: "Không gian" },
    { name: "menu", title: "Thực đơn" },
    { name: "events", title: "Sự kiện & Tiệc" },
    { name: "quote", title: "Trích dẫn" },
  ],
  fields: [
    // Hero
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
      initialValue: "Hương vị vùng cao, cội nguồn truyền thống",
    }),
    defineField({
      name: "heroSubtitle",
      title: "Mô tả",
      type: "text",
      rows: 3,
      group: "hero",
      initialValue:
        "Trải nghiệm di sản ẩm thực của vùng cao Tây Bắc, nơi mỗi món ăn kể một câu chuyện về đất, sương mù và con người.",
    }),
    defineField({
      name: "heroPrimaryButtonLabel",
      title: "Nút chính (label)",
      type: "string",
      group: "hero",
      initialValue: "Đặt bàn",
    }),
    defineField({
      name: "heroSecondaryButtonLabel",
      title: "Nút phụ (label)",
      type: "string",
      group: "hero",
      initialValue: "Xem thực đơn",
    }),

    // Intro
    defineField({
      name: "introEyebrow",
      title: "Nhãn nhỏ",
      type: "string",
      group: "intro",
      initialValue: "Ẩm thực Sapa đích thực",
    }),
    defineField({
      name: "introTitle",
      title: "Tiêu đề",
      type: "string",
      group: "intro",
      initialValue: "Sự tiện nghi tinh tế từ trái tim Hoàng Liên Sơn",
    }),
    defineField({
      name: "introBody",
      title: "Nội dung",
      type: "text",
      rows: 5,
      group: "intro",
      initialValue:
        "Nhà hàng tại Lá Dao không chỉ là nơi để ăn; đó là không gian nơi những nét mộc mạc của vùng cao gặp gỡ kỹ nghệ ẩm thực tinh tế. Chúng tôi nhập nguyên liệu trực tiếp từ nông dân người H'mông và Dao Đỏ địa phương, đảm bảo từng loại thảo mộc, rau củ và thịt đều mang trọn vẹn tinh túy thực sự của vùng đất mờ sương.",
    }),

    // Space
    defineField({
      name: "spaceTitle",
      title: "Tiêu đề",
      type: "string",
      group: "space",
      initialValue: "Không gian nhà hàng",
    }),
    defineField({
      name: "spacePhotos",
      title: "Ảnh không gian",
      description:
        "Kéo thả để đổi thứ tự. Cứ 4 ảnh thành một cụm: ảnh 1 lớn nằm ngang, ảnh 2 nên là ảnh dọc, ảnh 3 và 4 nằm ngang. Để trống thì mục này không hiện trên trang.",
      type: "array",
      group: "space",
      of: [
        {
          name: "spacePhoto",
          title: "Ảnh",
          type: "object",
          fields: [
            defineField({
              name: "image",
              title: "Ảnh",
              type: "image",
              validation: (rule) => rule.required(),
            }),
            defineField({ name: "alt", title: "Mô tả ảnh", type: "string" }),
          ],
          preview: { select: { title: "alt", media: "image" } },
        },
      ],
    }),

    // Menu
    defineField({
      name: "menuSectionEyebrow",
      title: "Nhãn nhỏ",
      type: "string",
      group: "menu",
      initialValue: "Lựa chọn hiện tại",
    }),
    defineField({
      name: "menuSectionTitle",
      title: "Tiêu đề",
      type: "string",
      group: "menu",
      initialValue: "Thực đơn theo mùa",
    }),
    defineField({
      name: "menuSectionDesc",
      title: "Mô tả",
      type: "text",
      rows: 3,
      group: "menu",
      initialValue:
        "Khám phá các dịch vụ hàng ngày của chúng tôi. Chúng tôi luôn cập nhật thực đơn vật lý với những nông sản tươi ngon nhất từ đỉnh núi.",
    }),
    defineField({
      name: "menuGallery",
      title: "Ảnh món ăn (lật trang)",
      description:
        "Hiện khi khách bấm nút \"Menu món ăn\", khách lướt ngang để xem. Mỗi ảnh là một trang, kéo thả để đổi thứ tự.",
      type: "array",
      group: "menu",
      of: [menuGalleryItem],
    }),
    defineField({
      name: "drinkGallery",
      title: "Ảnh menu đồ uống (lật trang)",
      description:
        "Hiện khi khách bấm nút \"Menu đồ uống\". Mỗi ảnh là một trang, kéo thả để đổi thứ tự. Để trống thì nút này không hiện.",
      type: "array",
      group: "menu",
      of: [menuGalleryItem],
    }),

    // Events & Functions
    defineField({
      name: "eventsImage",
      title: "Ảnh",
      type: "image",
      options: { hotspot: true },
      group: "events",
    }),
    defineField({
      name: "eventsEyebrow",
      title: "Nhãn nhỏ",
      type: "string",
      group: "events",
      initialValue: "Sự kiện & Tiệc",
    }),
    defineField({
      name: "eventsTitle",
      title: "Tiêu đề",
      type: "string",
      group: "events",
      initialValue: "Những buổi gặp gỡ thân mật trên mây",
    }),
    defineField({
      name: "eventsBody",
      title: "Nội dung",
      type: "text",
      rows: 5,
      group: "events",
      initialValue:
        "Dù là lễ kỷ niệm cột mốc, đám cưới nhỏ giữa núi rừng hay một buổi họp mặt doanh nghiệp tập trung, Lá Dao đều mang đến một phông nền tĩnh lặng vô song. Đội ngũ tổ chức sự kiện tận tâm của chúng tôi chuyên cá nhân hóa từng chi tiết.",
    }),
    defineField({
      name: "eventsFeatures",
      title: "Các đặc điểm nổi bật",
      type: "array",
      group: "events",
      of: [{ type: "eventFeature" }],
      initialValue: [
        {
          title: "Phòng riêng",
          desc: "Sức chứa lên tới 24 khách trong phòng kính biệt lập.",
        },
        {
          title: "Thuê trọn địa điểm",
          desc: "Toàn bộ không gian nhà hàng và sân hiên cho tối đa 80 khách.",
        },
      ],
    }),
    defineField({
      name: "eventsButtonLabel",
      title: "Nhãn nút",
      type: "string",
      group: "events",
      initialValue: "Tư vấn về sự kiện của bạn",
    }),

    // Quote
    defineField({
      name: "quoteText",
      title: "Trích dẫn",
      type: "text",
      rows: 3,
      group: "quote",
      initialValue:
        "Ăn tối tại Lá Dao mang lại cảm giác như được mời vào một ngôi nhà địa phương, nhưng với sự tinh tế của một nhà bếp đẳng cấp thế giới. Tầm nhìn ra thung lũng chỉ có thể so sánh với chiều sâu của hương vị.",
    }),
    defineField({
      name: "quoteCite",
      title: "Nguồn trích dẫn",
      type: "string",
      group: "quote",
      initialValue: "Tạp chí The Wanderlust",
    }),
  ],
  preview: {
    prepare: () => ({ title: "Trang Nhà hàng" }),
  },
});
