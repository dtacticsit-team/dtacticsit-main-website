import { useEffect } from "react";
import { COMPANY_INFO } from "@/data/companyData";

interface PageMetaOptions {
  title: string;
  description: string;
  path: string;
}

export function usePageMeta({ title, description, path }: PageMetaOptions): void {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, attr: string, value: string) => {
      let el = document.querySelector(selector);
      if (!el) {
        el = document.createElement("meta");
        if (selector.includes("property=")) {
          const match = selector.match(/property="([^"]+)"/);
          if (match) el.setAttribute("property", match[1]);
        } else {
          const match = selector.match(/name="([^"]+)"/);
          if (match) el.setAttribute("name", match[1]);
        }
        document.head.appendChild(el);
      }
      el.setAttribute(attr, value);
    };

    const canonicalUrl = `${COMPANY_INFO.domain}${path === "/" ? "/" : path}`;
    let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!link) {
      link = document.createElement("link");
      link.rel = "canonical";
      document.head.appendChild(link);
    }
    link.href = canonicalUrl;

    setMeta('meta[name="description"]', "content", description);
    setMeta('meta[property="og:title"]', "content", title);
    setMeta('meta[property="og:description"]', "content", description);
    setMeta('meta[property="og:url"]', "content", canonicalUrl);
    setMeta('meta[name="twitter:title"]', "content", title);
    setMeta('meta[name="twitter:description"]', "content", description);
  }, [title, description, path]);
}
