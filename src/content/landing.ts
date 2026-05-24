import type { Language, Localized } from "../i18n/translations";

export type TourCategoryId = "southeast" | "northeast" | "china";
export type GroupType = "family" | "business";
export type ContactChannel = "facebook" | "zalo";

type IconName =
  | "heart"
  | "briefcase"
  | "map"
  | "wallet"
  | "shield"
  | "users"
  | "sparkles"
  | "calendar"
  | "plane"
  | "messages"
  | "fileCheck";

export const brand = {
  name: "Ttravel",
  domain: "ttravel.cppsw.com",
};

export const hero = {
  eyebrow: {
    vi: "Tour Châu Á tươi mới, dễ đi, nhiều năng lượng",
    en: "Fresh, easy, energetic Asia tours",
  },
  title: {
    vi: "Ttravel thiết kế chuyến đi Châu Á đầy cảm hứng cho gia đình và doanh nghiệp",
    en: "Ttravel designs inspiring Asia trips for families and companies",
  },
  description: {
    vi: "Lịch trình thoải mái, điểm đến nhiều cảm xúc, chi phí dễ hiểu và tư vấn nhanh theo ngân sách, số khách, mùa đi và mục tiêu chuyến đi.",
    en: "Comfortable pacing, memorable destinations, transparent reference budgets and fast consultation based on group size, timing and travel goals.",
  },
  stats: [
    { value: "6-8", label: { vi: "nhóm tour nổi bật", en: "featured tour groups" } },
    { value: "2", label: { vi: "nhu cầu tư vấn rõ ràng", en: "clear consultation paths" } },
    { value: "1:1", label: { vi: "báo giá theo nhóm", en: "group-based quotation" } },
  ],
  image: {
    src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=82",
    alt: {
      vi: "Nhóm du khách doanh nghiệp vui vẻ trong hành trình Châu Á cùng Ttravel",
      en: "A cheerful company travel group on an Asia trip with Ttravel",
    },
  },
};

export const audiencePaths = [
  {
    id: "family" as GroupType,
    icon: "heart" as IconName,
    title: { vi: "Gia đình và cặp đôi", en: "Families and couples" },
    description: {
      vi: "Tour trọn gói dễ đi, nhịp lịch trình vừa sức, phù hợp trẻ em, người lớn tuổi hoặc chuyến nghỉ dưỡng riêng tư.",
      en: "Easy full-service trips with comfortable pacing for children, seniors or private holiday moments.",
    },
    bullets: [
      { vi: "Không cần tự ghép lịch trình phức tạp", en: "No complicated self-planning" },
      { vi: "Gợi ý khách sạn, bữa ăn và điểm tham quan theo ngân sách", en: "Hotel, meal and sightseeing guidance by budget" },
      { vi: "Tư vấn mùa đi, hộ chiếu, visa và bảo hiểm", en: "Season, passport, visa and insurance support" },
    ],
  },
  {
    id: "business" as GroupType,
    icon: "briefcase" as IconName,
    title: { vi: "Doanh nghiệp outbound", en: "Company outbound" },
    description: {
      vi: "Thiết kế chuyến đi kết hợp du lịch, team bonding, gala dinner hoặc incentive trip theo mục tiêu nội bộ.",
      en: "Travel programs combined with team bonding, gala dinners or incentive trips aligned with company goals.",
    },
    bullets: [
      { vi: "Tối ưu lịch trình theo số lượng và ngân sách", en: "Routes optimized for headcount and budget" },
      { vi: "Hỗ trợ kịch bản hoạt động nhóm và điều phối đoàn", en: "Team activity planning and group coordination" },
      { vi: "Báo giá rõ hạng mục để dễ trình duyệt nội bộ", en: "Clear line items for internal approval" },
    ],
  },
];

export const tourCategories = [
  { id: "southeast" as TourCategoryId, label: { vi: "Đông Nam Á", en: "Southeast Asia" } },
  { id: "northeast" as TourCategoryId, label: { vi: "Đông Bắc Á", en: "Northeast Asia" } },
  { id: "china" as TourCategoryId, label: { vi: "Trung Quốc/Hồng Kông/Đài Loan", en: "China/Hong Kong/Taiwan" } },
];

export const tours = [
  {
    category: "southeast" as TourCategoryId,
    title: { vi: "Thái Lan: Bangkok - Pattaya", en: "Thailand: Bangkok - Pattaya" },
    duration: { vi: "5 ngày 4 đêm", en: "5 days 4 nights" },
    price: { vi: "8,9 triệu VNĐ/khách", en: "VND 8.9M/person" },
    image: "https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=900&q=80",
    alt: { vi: "Chùa vàng và cảnh thành phố Bangkok trong tour Thái Lan", en: "Golden temple and Bangkok city view for a Thailand tour" },
    highlights: [
      { vi: "Lịch trình vui, dễ đi cho đoàn nhiều độ tuổi", en: "Fun, accessible pacing for mixed-age groups" },
      { vi: "Phù hợp gia đình, công ty nhỏ và gala dinner", en: "Good for families, small companies and gala dinners" },
      { vi: "Nhiều lựa chọn khách sạn và bữa ăn", en: "Flexible hotel and meal options" },
    ],
  },
  {
    category: "southeast" as TourCategoryId,
    title: { vi: "Singapore - Malaysia", en: "Singapore - Malaysia" },
    duration: { vi: "4 ngày 3 đêm", en: "4 days 3 nights" },
    price: { vi: "11,5 triệu VNĐ/khách", en: "VND 11.5M/person" },
    image: "https://images.unsplash.com/photo-1525625293386-3f8f99389edd?auto=format&fit=crop&w=900&q=80",
    alt: { vi: "Đường chân trời Singapore cho hành trình Singapore - Malaysia", en: "Singapore skyline for a Singapore - Malaysia itinerary" },
    highlights: [
      { vi: "Điểm đến sạch đẹp, dễ tạo thiện cảm cho đoàn", en: "Clean, polished destination for group travel" },
      { vi: "Kết hợp tham quan và mua sắm hợp lý", en: "Balanced sightseeing and shopping" },
      { vi: "Phù hợp incentive trip ngắn ngày", en: "Suitable for short incentive trips" },
    ],
  },
  {
    category: "southeast" as TourCategoryId,
    title: { vi: "Bali nghỉ dưỡng", en: "Bali retreat" },
    duration: { vi: "4 ngày 3 đêm", en: "4 days 3 nights" },
    price: { vi: "13,9 triệu VNĐ/khách", en: "VND 13.9M/person" },
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=900&q=80",
    alt: { vi: "Ruộng bậc thang và khung cảnh nghỉ dưỡng tại Bali", en: "Rice terraces and resort scenery in Bali" },
    highlights: [
      { vi: "Không khí nghỉ dưỡng, phù hợp cặp đôi", en: "Relaxed resort mood for couples" },
      { vi: "Có thể thêm hoạt động team bonding nhẹ", en: "Optional light team-bonding activities" },
      { vi: "Nhiều lựa chọn resort và villa", en: "Multiple resort and villa options" },
    ],
  },
  {
    category: "northeast" as TourCategoryId,
    title: { vi: "Hàn Quốc: Seoul - Nami", en: "Korea: Seoul - Nami" },
    duration: { vi: "5 ngày 4 đêm", en: "5 days 4 nights" },
    price: { vi: "15,9 triệu VNĐ/khách", en: "VND 15.9M/person" },
    image: "https://images.unsplash.com/photo-1538485399081-7c8ed6a6607e?auto=format&fit=crop&w=900&q=80",
    alt: { vi: "Đường phố Seoul trong hành trình Hàn Quốc", en: "Seoul street view for a Korea itinerary" },
    highlights: [
      { vi: "Cảnh đẹp theo mùa, phù hợp chụp ảnh đoàn", en: "Seasonal scenery for group photos" },
      { vi: "Kết hợp văn hóa, mua sắm và ẩm thực", en: "Culture, shopping and food in one route" },
      { vi: "Hỗ trợ tư vấn hồ sơ visa", en: "Visa document consultation support" },
    ],
  },
  {
    category: "northeast" as TourCategoryId,
    title: { vi: "Nhật Bản: Tokyo - Fuji", en: "Japan: Tokyo - Fuji" },
    duration: { vi: "6 ngày 5 đêm", en: "6 days 5 nights" },
    price: { vi: "28,9 triệu VNĐ/khách", en: "VND 28.9M/person" },
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=900&q=80",
    alt: { vi: "Núi Phú Sĩ và cảnh Nhật Bản trong tour Tokyo - Fuji", en: "Mount Fuji and Japan scenery for a Tokyo - Fuji tour" },
    highlights: [
      { vi: "Hành trình cao cấp cho gia đình và incentive", en: "Premium route for families and incentives" },
      { vi: "Tối ưu theo mùa hoa anh đào, lá đỏ hoặc tuyết", en: "Optimized for cherry blossom, autumn leaves or snow" },
      { vi: "Dễ nâng hạng khách sạn và trải nghiệm", en: "Easy hotel and experience upgrades" },
    ],
  },
  {
    category: "china" as TourCategoryId,
    title: { vi: "Trung Quốc: Thượng Hải - Hàng Châu", en: "China: Shanghai - Hangzhou" },
    duration: { vi: "5 ngày 4 đêm", en: "5 days 4 nights" },
    price: { vi: "13,5 triệu VNĐ/khách", en: "VND 13.5M/person" },
    image: "https://images.unsplash.com/photo-1548919973-5cef591cdbc9?auto=format&fit=crop&w=900&q=80",
    alt: { vi: "Đường chân trời Thượng Hải cho tour Trung Quốc", en: "Shanghai skyline for a China tour" },
    highlights: [
      { vi: "Lộ trình nhiều điểm mới, chi phí dễ tiếp cận", en: "Fresh route options with approachable cost" },
      { vi: "Phù hợp đoàn doanh nghiệp cần lịch trình rõ", en: "Good for companies needing structured schedules" },
      { vi: "Có thể tùy chỉnh điểm tham quan theo mùa", en: "Seasonal sightseeing customization available" },
    ],
  },
  {
    category: "china" as TourCategoryId,
    title: { vi: "Đài Loan: Đài Bắc - Đài Trung", en: "Taiwan: Taipei - Taichung" },
    duration: { vi: "5 ngày 4 đêm", en: "5 days 4 nights" },
    price: { vi: "14,9 triệu VNĐ/khách", en: "VND 14.9M/person" },
    image: "https://images.unsplash.com/photo-1470004914212-05527e49370b?auto=format&fit=crop&w=900&q=80",
    alt: { vi: "Đài Bắc về đêm trong hành trình Đài Loan", en: "Taipei at night for a Taiwan itinerary" },
    highlights: [
      { vi: "Ẩm thực phong phú, nhịp tour nhẹ nhàng", en: "Rich food scene and comfortable pacing" },
      { vi: "Phù hợp gia đình và nhóm bạn", en: "Works well for families and friend groups" },
      { vi: "Nhiều điểm chụp ảnh đẹp", en: "Many scenic photo spots" },
    ],
  },
  {
    category: "china" as TourCategoryId,
    title: { vi: "Hồng Kông: Thành phố và Disneyland", en: "Hong Kong: City and Disneyland" },
    duration: { vi: "4 ngày 3 đêm", en: "4 days 3 nights" },
    price: { vi: "16,9 triệu VNĐ/khách", en: "VND 16.9M/person" },
    image: "https://images.unsplash.com/photo-1536599018102-9f803c140fc1?auto=format&fit=crop&w=900&q=80",
    alt: { vi: "Cảnh đêm Hồng Kông cho tour gia đình và doanh nghiệp", en: "Hong Kong night view for family and company tours" },
    highlights: [
      { vi: "Hợp với gia đình có trẻ em", en: "Strong fit for families with children" },
      { vi: "Có thể kết hợp mua sắm và city tour", en: "Can combine shopping and city touring" },
      { vi: "Lịch trình ngắn, dễ sắp xếp nghỉ phép", en: "Short duration, easier to schedule" },
    ],
  },
];

export const valueProps = [
  { icon: "messages" as IconName, title: { vi: "Tư vấn theo nhu cầu thật", en: "Consultation by real needs" }, text: { vi: "Không ép lịch trình có sẵn; tư vấn theo ngân sách, số khách, mùa đi và mong muốn của đoàn.", en: "No forced templates; plans are shaped by budget, group size, season and travel goals." } },
  { icon: "wallet" as IconName, title: { vi: "Khoảng giá rõ ràng", en: "Clear reference pricing" }, text: { vi: "Mức giá tham khảo giúp bạn định hình ngân sách trước khi chốt dịch vụ chi tiết.", en: "Reference prices help you frame budget before confirming detailed services." } },
  { icon: "fileCheck" as IconName, title: { vi: "Hỗ trợ giấy tờ", en: "Document support" }, text: { vi: "Tư vấn hộ chiếu, visa, bảo hiểm và các lưu ý cần chuẩn bị trước chuyến đi.", en: "Guidance on passports, visas, insurance and preparation notes before departure." } },
  { icon: "users" as IconName, title: { vi: "Điều phối đoàn chuyên nghiệp", en: "Professional group coordination" }, text: { vi: "Phù hợp đoàn gia đình nhiều thế hệ, nhóm công ty và chương trình outbound.", en: "Suitable for multi-generation families, company groups and outbound programs." } },
];

export const caseStudies = [
  {
    title: { vi: "Đoàn 80 khách - Thái Lan", en: "80-guest group - Thailand" },
    meta: { vi: "Outbound + gala dinner", en: "Outbound + gala dinner" },
    result: { vi: "Lịch trình cân bằng giữa tham quan, ăn uống và hoạt động gắn kết nội bộ.", en: "Balanced sightseeing, dining and internal bonding activities." },
    note: { vi: "Cần thay bằng ảnh và số liệu thật trước khi chạy quảng cáo lớn.", en: "Replace with real imagery and figures before major ad spend." },
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=900&q=80",
    alt: { vi: "Ảnh minh họa đoàn doanh nghiệp trong chuyến outbound", en: "Illustrative company group photo during an outbound trip" },
  },
  {
    title: { vi: "Đoàn 45 khách - Singapore/Malaysia", en: "45-guest group - Singapore/Malaysia" },
    meta: { vi: "Incentive trip ngắn ngày", en: "Short incentive trip" },
    result: { vi: "Tối ưu thời gian di chuyển, điểm tham quan và bữa ăn để phù hợp lịch làm việc.", en: "Optimized transfers, sightseeing and meals around work schedules." },
    note: { vi: "Nội dung đang là case study mẫu, cần xác nhận dữ liệu thực tế.", en: "Sample case study content, real data needs confirmation." },
    image: "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=900&q=80",
    alt: { vi: "Ảnh minh họa nhóm công ty tham gia sự kiện du lịch", en: "Illustrative company group joining a travel event" },
  },
];

export const processSteps = [
  { icon: "messages" as IconName, title: { vi: "Tiếp nhận nhu cầu", en: "Understand needs" }, text: { vi: "Bạn gửi điểm đến, số khách, thời gian và mục tiêu chuyến đi.", en: "Share destination, headcount, timing and trip goals." } },
  { icon: "map" as IconName, title: { vi: "Gợi ý tuyến và lịch trình", en: "Suggest route and itinerary" }, text: { vi: "Ttravel đề xuất phương án phù hợp với nhịp di chuyển và ngân sách.", en: "Ttravel proposes routes that fit pacing and budget." } },
  { icon: "wallet" as IconName, title: { vi: "Chốt ngân sách dịch vụ", en: "Align budget and services" }, text: { vi: "Hai bên thống nhất hạng mục, tiêu chuẩn khách sạn, bữa ăn và phụ thu.", en: "Align inclusions, hotel class, meals and surcharges." } },
  { icon: "calendar" as IconName, title: { vi: "Chuẩn bị hồ sơ", en: "Prepare documents" }, text: { vi: "Hướng dẫn giấy tờ, lịch thanh toán, bảo hiểm và thông tin đoàn.", en: "Guide documents, payment schedule, insurance and group details." } },
  { icon: "plane" as IconName, title: { vi: "Khởi hành có hỗ trợ", en: "Depart with support" }, text: { vi: "Điều phối trước và trong chuyến để đoàn di chuyển thuận lợi.", en: "Coordination before and during the trip for smoother travel." } },
];

export const faq = [
  { q: { vi: "Giá tour đã bao gồm những gì?", en: "What does the tour price include?" }, a: { vi: "Giá tham khảo thường gồm vé máy bay, khách sạn, xe đưa đón, bữa ăn theo chương trình, vé tham quan cơ bản, bảo hiểm và trưởng đoàn/hướng dẫn tùy tuyến. Báo giá chính thức sẽ ghi rõ từng hạng mục.", en: "Reference pricing usually includes flights, hotels, transfers, listed meals, core attraction tickets, insurance and tour leader/guide depending on route. The official quote lists every item clearly." } },
  { q: { vi: "Có thể tùy chỉnh lịch trình theo ngân sách không?", en: "Can the itinerary be customized by budget?" }, a: { vi: "Có. Ttravel có thể điều chỉnh tuyến, khách sạn, bữa ăn, hoạt động nhóm và thời lượng để phù hợp ngân sách và mục tiêu chuyến đi.", en: "Yes. Ttravel can adjust routes, hotels, meals, team activities and duration to fit budget and travel objectives." } },
  { q: { vi: "Cần đặt cọc bao nhiêu?", en: "How much deposit is required?" }, a: { vi: "Mức đặt cọc phụ thuộc tuyến, thời điểm và điều kiện vé máy bay/khách sạn. Ttravel sẽ thông báo lịch thanh toán rõ ràng trong báo giá.", en: "Deposit depends on route, timing and airline/hotel conditions. Ttravel will provide a clear payment schedule in the quotation." } },
  { q: { vi: "Nếu đổi hoặc hủy tour thì xử lý thế nào?", en: "What happens if we change or cancel?" }, a: { vi: "Chính sách đổi/hủy phụ thuộc nhà cung cấp và thời điểm thông báo. Ttravel sẽ nêu điều kiện trước khi chốt để bạn chủ động ra quyết định.", en: "Change/cancellation terms depend on suppliers and notice timing. Ttravel will clarify conditions before confirmation." } },
  { q: { vi: "Ttravel có hỗ trợ visa/hộ chiếu không?", en: "Does Ttravel support visas/passports?" }, a: { vi: "Ttravel tư vấn danh sách giấy tờ cần chuẩn bị và lưu ý theo từng điểm đến. Website không thu thập giấy tờ cá nhân ở bước gửi yêu cầu tư vấn.", en: "Ttravel advises required documents and destination-specific notes. This website does not collect personal documents at the inquiry step." } },
  { q: { vi: "Tour có bảo hiểm và trưởng đoàn không?", en: "Are insurance and a tour leader included?" }, a: { vi: "Nhiều tuyến có bảo hiểm du lịch và trưởng đoàn/hướng dẫn theo chương trình. Hạng mục cụ thể sẽ được ghi trong báo giá để tránh hiểu nhầm.", en: "Many routes include travel insurance and tour leader/guide according to the program. Exact inclusions are listed in the quotation." } },
  { q: { vi: "Doanh nghiệp có thể thiết kế chương trình outbound riêng không?", en: "Can companies design a custom outbound program?" }, a: { vi: "Có. Ttravel có thể kết hợp du lịch, team bonding, gala dinner, khen thưởng hoặc hoạt động văn hóa nội bộ theo quy mô đoàn.", en: "Yes. Ttravel can combine travel, team bonding, gala dinners, incentive moments or internal culture activities based on group size." } },
];

export const options = {
  destinations: tours.map((tour) => tour.title),
  groupTypes: [
    { value: "family" as GroupType, label: { vi: "Gia đình/cặp đôi", en: "Family/couple" } },
    { value: "business" as GroupType, label: { vi: "Doanh nghiệp/outbound", en: "Business/outbound" } },
  ],
  channels: [
    { value: "facebook" as ContactChannel, label: { vi: "Facebook Messenger", en: "Facebook Messenger" } },
    { value: "zalo" as ContactChannel, label: { vi: "Zalo", en: "Zalo" } },
  ],
};

export function localize<T>(value: Localized<T>, language: Language): T {
  return value[language];
}
