import type { Metadata } from "next";
import "@fontsource-variable/cormorant-garamond/wght.css";
import "@fontsource-variable/cormorant-garamond/wght-italic.css";
import "@fontsource-variable/instrument-sans/wght.css";
import "./styles.css";
import { domain, isPrivatePreview, site } from "@/data/site";

export function generateMetadata(): Metadata {
  const indexable = Boolean(domain) && !isPrivatePreview();
  return {
    title: site.title,
    description: site.description,
    metadataBase: domain ? new URL(domain) : undefined,
    alternates: indexable ? { canonical: "/" } : undefined,
    robots: { index: indexable, follow: indexable },
    openGraph: {
      title: site.title, description: site.description, type: "website", locale: "pt_BR",
      ...(indexable ? { url: "/", images: [{ url: "/media/01-hero-background.webp", alt: "Identidade azul e dourada da Dra. Tayssa Fernandes" }] } : {}),
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}
