import {
  BriefcaseBusiness,
  CalendarDays,
  FileCheck2,
  HeartHandshake,
  MapPinned,
  MessageCircle,
  Plane,
  ShieldCheck,
  Sparkles,
  UsersRound,
  WalletCards,
} from "lucide-react";

const icons = {
  heart: HeartHandshake,
  briefcase: BriefcaseBusiness,
  map: MapPinned,
  wallet: WalletCards,
  shield: ShieldCheck,
  users: UsersRound,
  sparkles: Sparkles,
  calendar: CalendarDays,
  plane: Plane,
  messages: MessageCircle,
  fileCheck: FileCheck2,
};

export type IconName = keyof typeof icons;

export function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  const Component = icons[name];
  return <Component aria-hidden="true" className={className} strokeWidth={2} />;
}
