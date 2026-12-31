"use client";
// Records clicks on phone, WhatsApp, email and map links anywhere on the site as analytics events.
// Events: phone_click, whatsapp_click, email_click, directions_click. Email drafts are tracked in EmailButton.jsx.
import { useEffect } from "react";
import { track } from "@/lib/track";

const kinds = [["tel:", "phone_click"], ["https://wa.me/", "whatsapp_click"], ["mailto:", "email_click"], ["https://www.google.com/maps", "directions_click"]];

export default function ClickTracker() {
  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest?.("a[href]");
      const kind = a && kinds.find(([start]) => a.getAttribute("href").startsWith(start));
      if (kind && !a.dataset.blocked) track(kind[1], { link_place: a.dataset.place || "page" });
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}
