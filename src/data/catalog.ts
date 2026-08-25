export type Marketplace = "shopee" | "lazada" | "tiktok" | "tiki";

export type BuyLink = {
  marketplace: Marketplace;
  url: string;
};

export type Category = {
  slug: string;
  name: string;
  description: string;
  emoji: string;
};

export type Product = {
  slug: string;
  name: string;
  brand: string;
  category: string;
  featured?: boolean;
  rating: number;
  priceNote: string;
  excerpt: string;
  review: string;
  pros: string[];
  cons: string[];
  tiktokUrl: string;
  tiktokVideoId: string;
  tags: string[];
  buyLinks: BuyLink[];
  cover: string;
};

export const categories: Category[] = [
  {
    slug: "nha-cua",
    name: "Nhà cửa",
    description: "Đồ dùng nhà, dọn dẹp, tiện ích mỗi ngày.",
    emoji: "🏠",
  },
  {
    slug: "bep",
    name: "Nhà bếp",
    description: "Dụng cụ nấu nướng, lưu trữ, món mình dùng thật.",
    emoji: "🍳",
  },
  {
    slug: "lam-dep",
    name: "Làm đẹp",
    description: "Skincare, makeup, chăm sóc bản thân.",
    emoji: "✨",
  },
  {
    slug: "cong-nghe",
    name: "Công nghệ",
    description: "Gadget, phụ kiện, đồ điện tử đáng mua.",
    emoji: "📱",
  },
  {
    slug: "suc-khoe",
    name: "Sức khỏe",
    description: "Thói quen khỏe, thực phẩm chức năng, chăm sóc cơ thể.",
    emoji: "🌿",
  },
];

/**
 * Sản phẩm mẫu — thay bằng item thật từ kênh @hoangviethaa.
 * tiktokVideoId lấy từ URL video: tiktok.com/@user/video/VIDEO_ID
 */
export const products: Product[] = [
  {
    slug: "may-hut-bui-cam-tay",
    name: "Máy hút bụi cầm tay không dây",
    brand: "Ví dụ",
    category: "nha-cua",
    featured: true,
    rating: 4.6,
    priceNote: "khoảng 890.000đ",
    excerpt:
      "Gọn, hút lông thú và bụi góc sofa khá sạch. Phù hợp nhà nhỏ, không cần máy to.",
    review:
      "Mình dùng khoảng 3 tuần cho căn hộ. Pin đủ một vòng dọn nhanh. Lọc dễ tháo rửa. Lực hút ổn với thảm mỏng, thảm dày thì phải đi chậm. Ồn vừa, không quá khó chịu.",
    pros: ["Nhẹ, cất gọn", "Lọc dễ vệ sinh", "Hút lông thú tốt"],
    cons: ["Pin không bền nếu dọn cả nhà lớn", "Phụ kiện góc hẹp hơi ngắn"],
    tiktokUrl: "https://www.tiktok.com/@hoangviethaa",
    tiktokVideoId: "",
    tags: ["dọn nhà", "tiết kiệm thời gian"],
    buyLinks: [
      { marketplace: "shopee", url: "https://shopee.vn" },
      { marketplace: "tiktok", url: "https://www.tiktok.com/@hoangviethaa" },
    ],
    cover: "#E8D5C4",
  },
  {
    slug: "chao-chong-dinh",
    name: "Chảo chống dính đáy từ",
    brand: "Ví dụ",
    category: "bep",
    featured: true,
    rating: 4.4,
    priceNote: "khoảng 259.000đ",
    excerpt:
      "Trứng không dính khi lửa vừa. Rửa nhanh. Không dùng trên lửa lớn liên tục.",
    review:
      "Mình test trứng ốp, xào rau và pancake. Lửa vừa là đẹp. Lửa cao quá lớp chống dính sẽ xuống nhanh — mình nói rõ trong video. Tay cầm không nóng khi xào ngắn.",
    pros: ["Dễ rửa", "Nặng vừa tay", "Dùng được bếp từ"],
    cons: ["Không hợp lửa lớn kéo dài"],
    tiktokUrl: "https://www.tiktok.com/@hoangviethaa",
    tiktokVideoId: "",
    tags: ["bếp", "nấu ăn"],
    buyLinks: [
      { marketplace: "shopee", url: "https://shopee.vn" },
      { marketplace: "lazada", url: "https://www.lazada.vn" },
    ],
    cover: "#F0C9A0",
  },
  {
    slug: "serum-duong-am",
    name: "Serum dưỡng ẩm ban đêm",
    brand: "Ví dụ",
    category: "lam-dep",
    featured: true,
    rating: 4.3,
    priceNote: "khoảng 189.000đ",
    excerpt:
      "Da mình khô, serum này căng nhẹ sáng hôm sau. Không bết quá nếu lấy 2–3 giọt.",
    review:
      "Dùng 14 ngày, da má bớt căng. Mùi nhẹ. Người da dầu nên lấy ít và kết hợp kem mỏng. Không phải thần dược — mình chỉ ghi nhận da dễ chịu hơn, không khen quá.",
    pros: ["Thấm khá nhanh", "Dưỡng ẩm ổn", "Giá dễ thử"],
    cons: ["Da dầu dễ bóng nếu lấy nhiều"],
    tiktokUrl: "https://www.tiktok.com/@hoangviethaa",
    tiktokVideoId: "",
    tags: ["skincare", "da khô"],
    buyLinks: [
      { marketplace: "shopee", url: "https://shopee.vn" },
      { marketplace: "tiktok", url: "https://www.tiktok.com/@hoangviethaa" },
    ],
    cover: "#E4D4E8",
  },
  {
    slug: "tai-nghe-khong-day",
    name: "Tai nghe true wireless chống ồn",
    brand: "Ví dụ",
    category: "cong-nghe",
    featured: true,
    rating: 4.5,
    priceNote: "khoảng 1.290.000đ",
    excerpt:
      "Chống ồn đủ dùng xe bus, cafe. App EQ đơn giản. Case bỏ túi được.",
    review:
      "So với tai nghe cũ, bass gọn hơn, giọng podcast rõ. ANC không xóa hết tiếng còi nhưng giảm ồn nền rõ. Mic gọi ổn trong phòng, ngoài đường gió vẫn lọt.",
    pros: ["ANC ổn phân khúc", "Đeo lâu không đau", "Case nhỏ"],
    cons: ["Mic ngoài đường chưa xuất sắc"],
    tiktokUrl: "https://www.tiktok.com/@hoangviethaa",
    tiktokVideoId: "",
    tags: ["gadget", "làm việc"],
    buyLinks: [
      { marketplace: "shopee", url: "https://shopee.vn" },
      { marketplace: "lazada", url: "https://www.lazada.vn" },
      { marketplace: "tiki", url: "https://tiki.vn" },
    ],
    cover: "#C9D4C5",
  },
  {
    slug: "may-xay-mini",
    name: "Máy xay sinh tố mini",
    brand: "Ví dụ",
    category: "bep",
    rating: 4.1,
    priceNote: "khoảng 320.000đ",
    excerpt:
      "Xay smoothie buổi sáng nhanh. Không xay được đá viên to liên tục.",
    review:
      "Phù hợp 1–2 người. Rửa cối dễ. Motor nóng nếu xay đá lâu — mình khuyên xay chuối đông thay vì đá cứng.",
    pros: ["Nhanh", "Gọn kệ bếp"],
    cons: ["Không phải máy công suất lớn"],
    tiktokUrl: "https://www.tiktok.com/@hoangviethaa",
    tiktokVideoId: "",
    tags: ["bữa sáng"],
    buyLinks: [{ marketplace: "shopee", url: "https://shopee.vn" }],
    cover: "#D7E3C8",
  },
  {
    slug: "dem-ngu-mat-na",
    name: "Mặt nạ ngủ cấp ẩm",
    brand: "Ví dụ",
    category: "lam-dep",
    rating: 4.2,
    priceNote: "khoảng 95.000đ / hộp mini",
    excerpt: "Da sáng hôm sau rõ nếu da đang khô. Kết cấu gel, không nặng.",
    review:
      "Mình dùng 5 đêm. Da má bớt bong. Mùi dịu. Không thay được kem dưỡng nếu da rất khô — nên lớp mỏng rồi kem.",
    pros: ["Giá thử được", "Không nặng mặt"],
    cons: ["Hộp mini hết nhanh"],
    tiktokUrl: "https://www.tiktok.com/@hoangviethaa",
    tiktokVideoId: "",
    tags: ["skincare"],
    buyLinks: [
      { marketplace: "shopee", url: "https://shopee.vn" },
      { marketplace: "tiktok", url: "https://www.tiktok.com/@hoangviethaa" },
    ],
    cover: "#F3D1D8",
  },
  {
    slug: "den-ban-hoc",
    name: "Đèn bàn chống cận",
    brand: "Ví dụ",
    category: "cong-nghe",
    rating: 4.0,
    priceNote: "khoảng 450.000đ",
    excerpt: "Ánh sáng đều, có 3 mức. Giảm chói khi làm việc đêm.",
    review:
      "Mình đặt cạnh laptop. Mức 2 là đủ. Cần chỉnh góc để không bóng trên màn hình. Chân đế chắc vừa.",
    pros: ["Sáng đều", "Chỉnh được nhiệt độ màu"],
    cons: ["Dây hơi ngắn"],
    tiktokUrl: "https://www.tiktok.com/@hoangviethaa",
    tiktokVideoId: "",
    tags: ["làm việc", "học"],
    buyLinks: [
      { marketplace: "shopee", url: "https://shopee.vn" },
      { marketplace: "lazada", url: "https://www.lazada.vn" },
    ],
    cover: "#F2E6C9",
  },
  {
    slug: "may-massage-co",
    name: "Máy massage cổ vai gáy",
    brand: "Ví dụ",
    category: "suc-khoe",
    rating: 4.0,
    priceNote: "khoảng 399.000đ",
    excerpt:
      "Giảm mỏi sau ngồi máy tính. Nhiệt ấm dễ chịu. Không thay vật lý trị liệu.",
    review:
      "Dùng 15 phút tối. Cảm giác thư, không đau. Người cổ ngắn cần chỉnh vị trí. Pin được vài buổi.",
    pros: ["Có nhiệt", "Dùng nhanh trước ngủ"],
    cons: ["Không phải thiết bị y tế"],
    tiktokUrl: "https://www.tiktok.com/@hoangviethaa",
    tiktokVideoId: "",
    tags: ["văn phòng"],
    buyLinks: [
      { marketplace: "shopee", url: "https://shopee.vn" },
      { marketplace: "tiktok", url: "https://www.tiktok.com/@hoangviethaa" },
    ],
    cover: "#D9E4EE",
  },
];
