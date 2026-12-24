"use client";

import { useEffect } from "react";
import { track } from "@/lib/analytics";

// One delegated click listener for the whole site, so no button needs its own tracking code.
// Events: book_click, call_click, whatsapp_click, text_click, email_click, calendar_new_tab_click.
export default function AnalyticsEvents() {
  useEffect(() => {
    function onClick(e: MouseEvent) {
      const a = (e.target as Element | null)?.closest?.("a[href]");
      if (!a) return;
      const href = a.getAttribute("href") ?? "";
      const params = {
        page_path: window.location.pathname,
        link_text: (a.textContent ?? "").replace(/\s+/g, " ").trim().slice(0, 60),
      };
      if (href.startsWith("tel:")) track("call_click", params);
      else if (href.startsWith("sms:")) track("text_click", params);
      else if (href.startsWith("mailto:")) track("email_click", params);
      else if (href.includes("wa.me/") || href.includes("whatsapp.com")) track("whatsapp_click", params);
      else if (href.includes("acuityscheduling.com")) track("calendar_new_tab_click", params);
      else if (href === "/book" || href.startsWith("/book?") || href.startsWith("/book#")) track("book_click", params);
    }
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
