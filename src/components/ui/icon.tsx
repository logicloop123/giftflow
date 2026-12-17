import {
  BadgePercent, Boxes, Gift, Headset, Package, Palette, PenTool, Shirt, Signature, Sparkles, Stamp, Truck, UserPlus, Wallet,
  type LucideProps,
} from "lucide-react";

const ICONS = { BadgePercent, Boxes, Gift, Headset, Package, Palette, PenTool, Shirt, Signature, Sparkles, Stamp, Truck, UserPlus, Wallet };
export type IconName = keyof typeof ICONS;

/** Resolve an icon by name so content files can stay free of React imports. */
export function Icon({ name, ...props }: { name: IconName } & LucideProps) {
  const C = ICONS[name];
  return <C {...props} />;
}
