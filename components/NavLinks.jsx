"use client";
// Main menu on computers
import Link from "next/link";
import { usePathname } from "next/navigation";
import Glide from "./Glide";

export default function NavLinks({ items }) {
  const path = usePathname();
  return <Glide className="nl" watch={path}>{items.map((n) => <Link key={n.label} href={n.href} aria-current={path === n.href || path.startsWith(`${n.href}/`) ? "page" : undefined}>{n.label}</Link>)}</Glide>;
}
