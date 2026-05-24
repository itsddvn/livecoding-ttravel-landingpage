import type { ContactChannel, GroupType } from "../content/landing";
import type { Language } from "../i18n/translations";

export type LeadFormData = {
  fullName: string;
  phone: string;
  destination: string;
  guests: string;
  travelTime: string;
  groupType: GroupType | "";
  channel: ContactChannel;
};

export function getPublicConfig() {
  return {
    facebookUrl: import.meta.env.VITE_FACEBOOK_URL || "https://www.facebook.com/ttravel",
    zaloUrl: import.meta.env.VITE_ZALO_URL || "https://zalo.me/84000000000",
    phone: import.meta.env.VITE_PHONE || "+84000000000",
    metaPixelId: import.meta.env.VITE_META_PIXEL_ID || "",
  };
}

export function buildLeadMessage(data: LeadFormData, language: Language) {
  const groupType =
    data.groupType === "business"
      ? language === "vi"
        ? "Doanh nghiệp/outbound"
        : "Business/outbound"
      : language === "vi"
        ? "Gia đình/cặp đôi"
        : "Family/couple";

  if (language === "vi") {
    return [
      "Xin chào Ttravel, tôi muốn nhận báo giá tour riêng.",
      `Họ tên: ${data.fullName}`,
      `Số điện thoại/Zalo: ${data.phone}`,
      `Điểm đến quan tâm: ${data.destination}`,
      `Số lượng khách: ${data.guests}`,
      `Thời gian dự kiến: ${data.travelTime}`,
      `Loại nhóm: ${groupType}`,
      "Vui lòng tư vấn lịch trình và khoảng giá phù hợp.",
    ].join("\n");
  }

  return [
    "Hello Ttravel, I would like a custom tour quotation.",
    `Full name: ${data.fullName}`,
    `Phone/Zalo: ${data.phone}`,
    `Destination of interest: ${data.destination}`,
    `Number of guests: ${data.guests}`,
    `Expected travel time: ${data.travelTime}`,
    `Group type: ${groupType}`,
    "Please advise a suitable itinerary and reference budget.",
  ].join("\n");
}

export function buildChatUrl(channel: ContactChannel, message: string) {
  const { facebookUrl, zaloUrl } = getPublicConfig();
  const target = channel === "zalo" ? zaloUrl : facebookUrl;
  const separator = target.includes("?") ? "&" : "?";
  const messageParam = channel === "zalo" ? "text" : "message";
  return `${target}${separator}${messageParam}=${encodeURIComponent(message)}`;
}

export function openChatWithLead(channel: ContactChannel, message: string) {
  const url = buildChatUrl(channel, message);
  const opened = window.open(url, "_blank", "noopener,noreferrer");
  return Boolean(opened);
}
