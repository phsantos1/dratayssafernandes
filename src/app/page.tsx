import { headers } from "next/headers";
import Header from "@/components/header";
import Motion from "@/components/motion";
import { isLocalPreview } from "@/data/private-preview";
import { appointmentHref, domain, navigation, professionalRegistration, recordsAppointmentsLocally, site } from "@/data/site";
import { clinicalMedia } from "@/data/clinical-media";
import CareMotion from "@/sections/care-motion";
import Comparison from "@/sections/comparison";
import { Hero, AppointmentGuide, About, Treatments, Experience, Faq, Contact, FinalCta, Footer } from "@/sections/content";

export default async function Home() {
  const preview = isLocalPreview(await headers());
  const recordsLocally = recordsAppointmentsLocally();
  const media = clinicalMedia(preview, professionalRegistration);
  const attribution = professionalRegistration ? `${site.name} · CRO-MG ${professionalRegistration}` : undefined;
  const links = media.caseIds.length ? [...navigation.slice(0, 3), { id: "resultados", label: "Antes e depois" }, ...navigation.slice(3)] : navigation;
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
    <Header links={links} book={appointmentHref} />
    <main id="conteudo" tabIndex={-1}>
      <Hero recordsLocally={recordsLocally} />
      <AppointmentGuide recordsLocally={recordsLocally} />
      <Treatments recordsLocally={recordsLocally} />
      <About media={media} attribution={attribution} />
      <CareMotion appointmentHref={appointmentHref} />
      {media.caseIds.length > 0 && <Comparison appointmentHref={appointmentHref} media={media} attribution={attribution} preview={preview} />}
      <Experience media={media} attribution={attribution} preview={preview} />
      <Faq recordsLocally={recordsLocally} />
      <Contact />
      <FinalCta recordsLocally={recordsLocally} />
    </main>
    <Footer />
    <Motion />
  </>;
}
