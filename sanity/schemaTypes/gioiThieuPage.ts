import { defineField, defineType } from "sanity";

export const gioiThieuPage = defineType({
  name: "gioiThieuPage",
  title: "Trang Giới thiệu",
  type: "document",
  groups: [
    { name: "hero", title: "Hero", default: true },
    { name: "talVan", title: "Bản Tả Van" },
    { name: "culture", title: "Văn hoá" },
    { name: "explore", title: "Khám phá" },
    { name: "story", title: "Câu chuyện Lá Dao" },
    { name: "mission", title: "Sứ mệnh" },
    { name: "staff", title: "Nhân sự" },
    { name: "reviews", title: "Đánh giá" },
    { name: "contact", title: "Liên hệ" },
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
      initialValue: "Về Lá Dao",
    }),
    defineField({
      name: "heroSubtitle",
      title: "Mô tả",
      type: "text",
      rows: 3,
      group: "hero",
      initialValue:
        "Câu chuyện về bản Tả Van và hành trình xây dựng nên Lá Dao — nơi văn hoá bản địa và sự chữa lành hoà quyện làm một.",
    }),

    // Bản Tả Van
    defineField({
      name: "talVanEyebrow",
      hidden: true, // no longer shown on the page
      title: "Nhãn nhỏ",
      type: "string",
      group: "talVan",
      initialValue: "Bản Tả Van, Sa Pa",
    }),
    defineField({
      name: "talVanTitle",
      title: "Tiêu đề",
      type: "string",
      group: "talVan",
      initialValue: "Ngôi làng cổ giữa thung lũng Mường Hoa",
    }),
    defineField({
      name: "talVanIntro",
      title: "Giới thiệu",
      type: "text",
      rows: 6,
      group: "talVan",
      initialValue:
        "Bản Tả Van là ngôi làng cổ xinh đẹp cách trung tâm Sa Pa khoảng 12 km, nổi tiếng với thung lũng Mường Hoa thơ mộng và những thửa ruộng bậc thang tuyệt đẹp.\n\nNơi đây là địa bàn sinh sống lâu đời của đồng bào các dân tộc, trong đó chủ yếu là người H'Mông, người Dao và Giáy, tạo nên một bức tranh giao thoa văn hóa đặc sắc.",
    }),
    defineField({
      name: "talVanImage",
      title: "Ảnh",
      type: "image",
      options: { hotspot: true },
      group: "talVan",
    }),
    defineField({
      name: "beautyBody",
      title: "Đoạn văn miêu tả vẻ đẹp Tả Van",
      type: "text",
      rows: 8,
      group: "talVan",
      initialValue:
        "Vẻ đẹp của bản Tả Van hiện lên như một bức tranh đầy thơ mộng của Thung Lũng Mường Hoa, nơi con người và thiên nhiên hòa quyện làm một. Đập vào mắt du khách là những thửa ruộng bậc thang uốn lượn mềm mại, thay màu áo mới theo từng mùa: khi thì xanh mướt sức sống thì con gái, lúc lại nhuộm sắc vàng óng ả, thơm hương lúa chín dưới ánh nắng vàng hanh hao. Thấp thoáng giữa làn sương mờ ảo là dòng suối Mường Hoa róc rách chảy qua những hòn đá cuội, uốn lượn ôm trọn lấy những thửa ruộng bậc thang. Đến với Tả Van, ta như được trút bỏ mọi muộn phiền để đắm mình vào không gian yên bình, hít hà không khí trong lành.",
    }),

    // Văn hoá
    defineField({
      name: "cultureSectionTitle",
      title: "Tiêu đề mục",
      type: "string",
      group: "culture",
      initialValue: "Giao thoa văn hoá ba dân tộc",
    }),
    defineField({
      name: "cultureHmong",
      title: "Văn hoá người H'Mông",
      type: "object",
      group: "culture",
      fields: [
        defineField({ name: "ethnicName", title: "Tên dân tộc", type: "string", initialValue: "H'Mông" }),
        defineField({
          name: "craftName",
          title: "Tên nét văn hoá",
          type: "string",
          initialValue: "Vẽ sáp ong",
        }),
        defineField({
          name: "desc",
          title: "Mô tả",
          type: "text",
          rows: 4,
          initialValue:
            "Vẽ sáp ong là nghệ thuật thủ công truyền thống sử dụng sáp nóng vẽ hoa văn lên vải trước khi nhuộm chàm, tạo nên những họa tiết sắc nét mang đậm bản sắc văn hóa của người H'Mông.",
        }),
        defineField({ name: "image", title: "Ảnh", type: "image", options: { hotspot: true } }),
        defineField({ name: "credit", title: "Nguồn ảnh (nếu là ảnh mượn)", type: "string" }),
        defineField({ name: "creditUrl", title: "Link nguồn ảnh", type: "url" }),
      ],
    }),
    defineField({
      name: "cultureDao",
      title: "Văn hoá người Dao",
      type: "object",
      group: "culture",
      fields: [
        defineField({ name: "ethnicName", title: "Tên dân tộc", type: "string", initialValue: "Dao" }),
        defineField({
          name: "craftName",
          title: "Tên nét văn hoá",
          type: "string",
          initialValue: "Tắm lá thuốc",
        }),
        defineField({
          name: "desc",
          title: "Mô tả",
          type: "text",
          rows: 4,
          initialValue:
            "Tắm lá thuốc là nét văn hóa y học độc đáo của người Dao đỏ, sử dụng bài thuốc từ hàng chục loại thảo mộc rừng giúp thải độc, lưu thông khí huyết và phục hồi sức khỏe.",
        }),
        defineField({ name: "image", title: "Ảnh", type: "image", options: { hotspot: true } }),
        defineField({ name: "credit", title: "Nguồn ảnh (nếu là ảnh mượn)", type: "string" }),
        defineField({ name: "creditUrl", title: "Link nguồn ảnh", type: "url" }),
      ],
    }),
    defineField({
      name: "cultureGiay",
      title: "Văn hoá người Giáy",
      type: "object",
      group: "culture",
      fields: [
        defineField({ name: "ethnicName", title: "Tên dân tộc", type: "string", initialValue: "Giáy" }),
        defineField({
          name: "craftName",
          title: "Tên nét văn hoá",
          type: "string",
          initialValue: "Giã bánh dày",
        }),
        defineField({
          name: "desc",
          title: "Mô tả",
          type: "text",
          rows: 4,
          initialValue:
            "Giã bánh dày là nét đẹp văn hóa truyền thống của người Giáy, trong đó xôi nếp nương chín nóng được giã nhuyễn trong cối đá để tạo thành khối bột mịn, dẻo thơm, dùng làm lễ vật cúng tổ tiên và thết đãi khách quý.",
        }),
        defineField({ name: "image", title: "Ảnh", type: "image", options: { hotspot: true } }),
        defineField({ name: "credit", title: "Nguồn ảnh (nếu là ảnh mượn)", type: "string" }),
        defineField({ name: "creditUrl", title: "Link nguồn ảnh", type: "url" }),
      ],
    }),

    // Khám phá
    defineField({
      name: "exploreSectionTitle",
      title: "Tiêu đề mục",
      type: "string",
      group: "explore",
      initialValue: "Toạ độ khám phá tại Tả Van",
    }),
    defineField({
      name: "exploreSpots",
      title: "Danh sách địa điểm",
      type: "array",
      group: "explore",
      of: [{ type: "exploreSpot" }],
      initialValue: [
        {
          title: "Bãi đá cổ",
          desc: "Bãi đá cổ Sa Pa là một di tích khảo cổ cấp quốc gia của Việt Nam. Nơi đây lưu giữ gần 200 khối đá sa thạch mang nhiều hình thù, ký tự và hoa văn kỳ lạ mà cho đến nay các nhà khoa học vẫn chưa thể giải mã hoàn toàn.",
        },
        {
          title: "Cầu Mây",
          desc: "Cầu Mây bản Tả Van là cây cầu treo mộc mạc được kết bằng những sợi mây rừng dẻo dai vắt ngang dòng suối Mường Hoa.",
        },
      ],
    }),

    // Câu chuyện Lá Dao
    defineField({
      name: "storyEyebrow",
      hidden: true, // no longer shown on the page
      title: "Nhãn nhỏ",
      type: "string",
      group: "story",
      initialValue: "Câu chuyện Lá Dao",
    }),
    defineField({
      name: "storyTitle",
      title: "Tiêu đề",
      type: "string",
      group: "story",
      initialValue: "Nơi mọi mệt mỏi được trút lại phía sau",
    }),
    defineField({
      name: "storyIntro",
      title: "Đoạn mở đầu",
      type: "text",
      rows: 4,
      group: "story",
      initialValue:
        "Tọa lạc ngay giữa lòng bản Tả Van - Sa Pa, Lá Dao mang đến một tổ hợp trải nghiệm trọn vẹn cho kỳ nghỉ của bạn: nghỉ ngơi tại homestay bình yên, thưởng thức ẩm thực Tây Bắc và thư giãn với dịch vụ spa, tắm lá thuốc.",
    }),
    defineField({
      name: "storyBlocks",
      title: "Spa, Nhà hàng, Homestay",
      type: "array",
      group: "story",
      of: [{ type: "storyBlock" }],
    }),

    // Sứ mệnh
    defineField({
      name: "missionTitle",
      title: "Tiêu đề",
      type: "string",
      group: "mission",
      initialValue: "Sứ mệnh và giá trị của Lá Dao",
    }),
    defineField({
      name: "missionBody",
      title: "Nội dung",
      description: "Để trống thì mục này sẽ không hiển thị trên web. Điền nội dung khi sẵn sàng.",
      type: "text",
      rows: 6,
      group: "mission",
    }),

    // Nhân sự
    defineField({
      name: "staffTitle",
      title: "Tiêu đề",
      type: "string",
      group: "staff",
      initialValue: "Nhân sự người bản địa",
    }),
    defineField({
      name: "staffMembers",
      title: "Danh sách nhân sự",
      description: "Để trống thì mục này sẽ không hiển thị trên web.",
      type: "array",
      group: "staff",
      of: [{ type: "staffMember" }],
    }),

    // Đánh giá
    defineField({
      name: "reviewsTitle",
      title: "Tiêu đề",
      type: "string",
      group: "reviews",
      initialValue: "Khách hàng nói gì về Lá Dao",
    }),
    defineField({
      name: "reviews",
      title: "Danh sách đánh giá",
      description:
        "Copy nội dung từ Google Reviews vào đây. Để trống thì mục này sẽ không hiển thị trên web.",
      type: "array",
      group: "reviews",
      of: [{ type: "customerReview" }],
    }),

    // Liên hệ — hiển thị ở Footer chung toàn site
    defineField({
      name: "address",
      title: "Địa chỉ hiển thị",
      type: "string",
      group: "contact",
      initialValue: "Tả Van, Sa Pa, Lào Cai, Việt Nam",
    }),
    defineField({
      name: "googleMapsUrl",
      title: "Link Google Maps",
      type: "url",
      group: "contact",
      initialValue: "https://maps.app.goo.gl/ni3yffp2ds2vbfKo6?g_st=ic",
    }),
    defineField({
      name: "tiktokUrl",
      title: "Link TikTok",
      type: "url",
      group: "contact",
      initialValue: "https://www.tiktok.com/@zdao.spahome.stay",
    }),
    defineField({
      name: "facebookUrl",
      title: "Link Facebook",
      type: "url",
      group: "contact",
      initialValue: "https://www.facebook.com/share/1NwTkudfi3/?mibextid=wwXIfr",
    }),
    defineField({
      name: "email",
      title: "Email",
      type: "string",
      group: "contact",
      initialValue: "Ladaospa@gmail.com",
    }),
    defineField({
      name: "phoneNumbers",
      title: "Số điện thoại",
      type: "array",
      group: "contact",
      of: [{ type: "string" }],
      initialValue: ["0946.541.541", "0912.541.541", "0869.699.816"],
    }),
  ],
  preview: {
    prepare: () => ({ title: "Trang Giới thiệu" }),
  },
});
