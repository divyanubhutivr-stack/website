import {
  AppWindow, Box, Building2, ChartLine, ClipboardCheck, DraftingCompass, FileCheck, FilePen, FileText, Flame, Glasses,
  GraduationCap, Hammer, Handshake, Landmark, MapPin, MapPinned, Megaphone, Network, PartyPopper, Projector, RefreshCw,
  Send, Shirt, ShieldCheck, ShoppingBag, Snowflake, Sparkles, TrainFront, UtensilsCrossed, Wrench, Users, Truck, Film, Ticket, Eye, Music, Wind, type LucideIcon,
} from "lucide-react";

/** Icons referenced by name from src/content (so content files stay plain data). */
const ICONS: Record<string, LucideIcon> = {
  AppWindow, Box, Building2, ChartLine, ClipboardCheck, DraftingCompass, FileCheck, FilePen, FileText, Flame, Glasses,
  GraduationCap, Hammer, Handshake, Landmark, MapPin, MapPinned, Megaphone, Network, PartyPopper, Projector, RefreshCw,
  Send, Shirt, ShieldCheck, ShoppingBag, Snowflake, Sparkles, TrainFront, UtensilsCrossed, Wrench, Users, Truck, Film, Ticket, Eye, Music, Wind,
};

export function Icon({ name, size = 22, className = "" }: { name: string; size?: number; className?: string }) {
  const C = ICONS[name] ?? Sparkles;
  return <C size={size} className={className} aria-hidden />;
}
