import {
  SiNextdotjs, SiReact, SiTypescript, SiJavascript, SiNodedotjs, SiMongodb,
  SiPostgresql, SiTailwindcss, SiFigma, SiStripe,
  SiVercel, SiShopify, SiWordpress, SiDocker, SiPrisma
} from "react-icons/si";
import { Code2 } from "lucide-react";

const icons: Record<string, React.ComponentType<{ size?: number }>> = {
  "Next.js": SiNextdotjs, React: SiReact, TypeScript: SiTypescript, JavaScript: SiJavascript,
  "Node.js": SiNodedotjs, MongoDB: SiMongodb, PostgreSQL: SiPostgresql,
  "Tailwind CSS": SiTailwindcss, Figma: SiFigma, Stripe: SiStripe,
  Vercel: SiVercel, Shopify: SiShopify, WordPress: SiWordpress, Docker: SiDocker, Prisma: SiPrisma,
};

export function TechBadge({ name }: { name: string }) {
  const Icon = icons[name] || Code2;
  return <span className="tech-badge"><Icon size={15}/><span>{name}</span></span>;
}

export function TechBadges({ items, limit }: { items: string[]; limit?: number }) {
  const visible = limit ? items.slice(0, limit) : items;
  return <div className="tech-row">{visible.map((name) => <TechBadge key={name} name={name}/>)}</div>;
}
