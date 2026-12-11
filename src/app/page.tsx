import { headers } from "next/headers";
import Header from "@/components/header";
import Motion from "@/components/motion";
import { isLocalPreview } from "@/data/private-preview";
import { appointmentHref, domain, navigation, recordsAppointmentsLocally, site } from "@/data/site";
import CareMotion from "@/sections/care-motion";
import Comparison from "@/sections/comparison";
import { Hero, AppointmentGuide, About, Treatments, Experience, Faq, Contact, FinalCta, Footer } from "@/sections/content";

export default async function Home() {
  const preview = isLocalPreview(await headers());
  const recordsLocally = recordsAppointmentsLocally();
  const structured = {
    "@context": "https://schema.org",
    "@type": "Dentist",
    name: site.name,
    ...(domain && !preview ? { url: domain } : {}),
    telephone: site.internationalPhone,
    address: {
      "@type": "PostalAddress", streetAddress: site.street, addressLocality: site.city,
      addressRegion: site.state, postalCode: site.postcode, addressCountry: "BR",
    },
    sameAs: [site.instagram],
    openingHoursSpecification: site.hours.map(({ days, opens, closes }) => ({
      "@type": "OpeningHoursSpecification", dayOfWeek: days, opens, closes,
    })),
  };
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structured).replace(/</g, "\\u003c") }} />
    <Header links={navigation} book={appointmentHref} />
    <main id="conteudo" tabIndex={-1}>
      <Hero recordsLocally={recordsLocally} />
      <AppointmentGuide recordsLocally={recordsLocally} />
      <Treatments recordsLocally={recordsLocally} />
      <About preview={preview} />
      <CareMotion appointmentHref={appointmentHref} />
      {preview && <Comparison appointmentHref={appointmentHref} />}
      <Experience preview={preview} />
      <Faq recordsLocally={recordsLocally} />
      <Contact />
      <FinalCta recordsLocally={recordsLocally} />
    </main>
    <Footer />
    <Motion />
  </>;
}
