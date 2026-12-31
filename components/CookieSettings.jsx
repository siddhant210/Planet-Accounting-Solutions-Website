"use client";
// Opens the cookie banner again, so a visitor can change or withdraw their choice.
import { OPEN_EVENT } from "@/lib/consent";

export default function CookieSettings({ className }) {
  return <button type="button" className={className} onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>Cookie settings</button>;
}
