/* eslint-disable @next/next/no-img-element -- derivados locais com tamanhos explícitos */
import { Action, Brand, Eyebrow } from "@/components/ui";
import { appointmentHref, bookingFaq, mapDirectionsHref, mapEmbedHref, navigation, phoneHref, professionalRegistration, site, whatsappHref } from "@/data/site";
import type { ClinicalMedia } from "@/data/clinical-media";
import ServiceRequest from "./service-request";

export function Hero({ recordsLocally }: { recordsLocally: boolean }) {
  return <section id="inicio" tabIndex={-1} className="hero" aria-labelledby="hero-title">
    <picture className="hero-portrait">
      <source media="(min-width: 681px)" srcSet="/media/00-hero-referencia.webp" width="1672" height="941" />
      <source media="(max-width: 420px)" srcSet="/media/00-hero-retrato-mobile.webp" />
      <img src="/media/00-hero-retrato.webp" alt="" width="746" height="941" fetchPriority="high" />
    </picture>
    <div className="hero-shell wrap">
      <div className="hero-words">
        <img className="hero-signature" src="/media/assinatura.webp" alt="Tayssa Fernandes, dentista" width="470" height="308" />
        <h1 id="hero-title">A beleza de cuidar.</h1>
        <p className="hero-service">Odontologia humanizada</p>
        <p className="hero-lede">Cuidado, acolhimento e excelência em cada atendimento.</p>
        <p className="hero-location"><span aria-hidden="true" />Formiga, MG</p>
      </div>
      <div className="hero-actions">
        <a className="hero-button hero-book" href={appointmentHref}><span>Agende sua avaliação</span></a>
        {whatsappHref ?
          <a className="hero-button hero-whatsapp" href={whatsappHref}><span>Fale no WhatsApp</span></a> :
          <>
            <button className="hero-button hero-whatsapp hero-help-desktop" type="button" popoverTarget="hero-whatsapp-info" aria-haspopup="dialog">
              <span>Fale no WhatsApp</span>
            </button>
            <a className="hero-button hero-whatsapp hero-help-mobile" href="#como-agendar"><span>Como agendar</span></a>
          </>}
      </div>
    </div>
    {!whatsappHref && <div id="hero-whatsapp-info" className="hero-popover" popover="auto" role="dialog" aria-labelledby="hero-contact-title">
      <h2 id="hero-contact-title">Como agendar</h2>
      <p>{recordsLocally ? "Envie seu pedido pelo site ou ligue para a equipe para combinar um horário." : "Escolha o atendimento e ligue para a equipe para combinar um horário."}</p>
      <div className="hero-contact-actions">
        <Action href={appointmentHref} variant="navy" data-close-popover="hero-whatsapp-info">Solicitar avaliação</Action>
        <a href={phoneHref}>Ligar para {site.phone}</a>
      </div>
      <button type="button" className="hero-popover-close" popoverTarget="hero-whatsapp-info" popoverTargetAction="hide" aria-label="Fechar aviso">×</button>
    </div>}
  </section>;
}

export function AppointmentGuide({ recordsLocally }: { recordsLocally: boolean }) {
  return <section className="appointment-guide" id="como-agendar" tabIndex={-1} aria-labelledby="guide-title">
    <div className="wrap appointment-guide-inner">
      <div className="guide-heading">
        <h2 id="guide-title">Como agendar <em>sua avaliação.</em></h2>
        <Action href={appointmentHref} variant="navy">{recordsLocally ? "Iniciar pedido" : "Escolher atendimento"}</Action>
      </div>
      <ol className="guide-steps">
        <li><h3>Escolha o atendimento</h3><p>Marque o que você procura. Se estiver em dúvida, escolha “Outro”.</p></li>
        {recordsLocally
          ? <li><h3>Deixe seu contato</h3><p>Informe nome e telefone com DDD e envie seu pedido.</p></li>
          : <li><h3>Ligue para o consultório</h3><p>Informe o que você procura e consulte os horários disponíveis.</p></li>}
        <li><h3>Combine o horário</h3><p>Confirme o dia e a hora da avaliação com a equipe.</p></li>
      </ol>
    </div>
  </section>;
}

export function About({ media, attribution }: { media: ClinicalMedia; attribution?: string }) {
  const hasPhoto = media.photos.includes("paciente");
  return <section className="about wrap" id="sobre" tabIndex={-1} aria-labelledby="about-title">
    <figure className="about-figure" data-reveal>
      <div className="about-media">
        {hasPhoto ? <img src={`${media.base}/paciente.webp`} width="528" height="707" loading="lazy" alt="Dra. Tayssa Fernandes ao lado de uma paciente, ambas sorrindo" /> :
          <img src="/media/00-hero-retrato.webp" width="746" height="941" loading="lazy" alt="Retrato da Dra. Tayssa Fernandes" />}
      </div>
      {hasPhoto && attribution && <figcaption className="photo-credit">{attribution}</figcaption>}
    </figure>
    <div className="about-copy" data-reveal>
      <Eyebrow>Sobre a Dra.</Eyebrow>
      <h2 id="about-title">Conheça a <em>Dra. Tayssa Fernandes.</em></h2>
      <p>Dentista em Formiga, Minas Gerais. Na avaliação, você pode explicar o que procura, tirar dúvidas e conversar sobre os próximos passos.</p>
      <Action variant="navy" href={appointmentHref}>Solicitar avaliação com a Dra.</Action>
    </div>
  </section>;
}

export function Treatments({ recordsLocally }: { recordsLocally: boolean }) {
  return <ServiceRequest phoneHref={phoneHref} phoneLabel={site.phone} recordsLocally={recordsLocally} />;
}

export function Experience({ media, attribution, preview }: { media: ClinicalMedia; attribution?: string; preview: boolean }) {
  const hasFamily = media.photos.includes("familia");
  const hasChild = media.photos.includes("crian");
  if (!hasFamily && !hasChild) return null;
  return <section className="experience wrap" aria-labelledby="experience-title">
    <div className="experience-copy" data-reveal>
      <Eyebrow>Experiência</Eyebrow>
      <h2 id="experience-title">Encontros que <em>fazem parte do cuidado.</em></h2>
      <Action variant="navy" href={appointmentHref}>Agendar minha avaliação</Action>
    </div>
    <div className="experience-photos">
      {hasFamily && <figure data-reveal>
        <img src={`${media.base}/familia.webp`} width="576" height="699" loading="lazy" alt="Dra. Tayssa Fernandes com uma família" />
        {attribution && <figcaption className="photo-credit">{attribution}</figcaption>}
      </figure>}
      {hasChild && <figure data-reveal>
        <img src={`${media.base}/crian.webp`} width="710" height="856" loading="lazy" alt={preview ? "Dra. Tayssa Fernandes ao lado de uma criança sorrindo" : "Dra. Tayssa Fernandes ao lado de uma criança com a identidade preservada"} />
        {attribution && <figcaption className="photo-credit">{attribution}</figcaption>}
      </figure>}
    </div>
  </section>;
}

export function Faq({ recordsLocally }: { recordsLocally: boolean }) {
  return <section className="faq" aria-labelledby="faq-title">
    <div className="wrap faq-grid">
      <div data-reveal><Eyebrow>Antes da visita</Eyebrow><h2 id="faq-title">Perguntas <em>frequentes.</em></h2></div>
      <div>{bookingFaq(recordsLocally).map(({ question, answer, link }) =>
        <details key={question}>
          <summary>{question}<span aria-hidden="true" /></summary>
          <p>{answer}{link && <> <a href={link.href}>{link.text}</a></>}</p>
        </details>)}
      </div>
    </div>
  </section>;
}

export function Contact() {
  return <section className="contact wrap" id="contato" tabIndex={-1} aria-labelledby="contact-title">
    <div className="contact-intro" data-reveal>
      <Eyebrow>Localização e horários</Eyebrow>
      <h2 id="contact-title">Sua avaliação <em>em Formiga.</em></h2>
      <Action variant="navy" href={appointmentHref}>Solicitar avaliação</Action>
    </div>
    <div className="contact-data">
      <address>
        <h3>Endereço e contato</h3>
        <p>{site.street}<br />{site.city} — {site.state} · {site.postcode}</p>
        <a href={phoneHref}>Agendar por telefone <span className="sr-only">{site.phone}</span></a>
        <a href={mapDirectionsHref} target="_blank" rel="noopener noreferrer">Traçar rota no Google Maps <span aria-hidden="true">↗</span></a>
      </address>
      <div className="hours">
        <h3>Horários de atendimento</h3>
        <dl>
          {site.hours.map(({ label, opens, closes }) => <div key={label}><dt>{label}</dt><dd>{opens}–{closes}</dd></div>)}
          <div><dt>Sábado e domingo</dt><dd>Fechado</dd></div>
        </dl>
      </div>
    </div>
    <div className="contact-map">
      <iframe
        title="Google Maps do consultório da Dra. Tayssa Fernandes"
        src={mapEmbedHref}
        width="1120"
        height="390"
        loading="lazy"
        referrerPolicy="no-referrer"
        allowFullScreen
      />
    </div>
  </section>;
}

export function FinalCta({ recordsLocally }: { recordsLocally: boolean }) {
  return <section className="final-cta" aria-labelledby="final-title">
    <img src="/media/12-final-ctaa.webp" width="1500" height="844" loading="lazy" alt="" />
    <div className="wrap" data-reveal>
      <h2 id="final-title">Vamos conversar <em>sobre sua avaliação?</em></h2>
      <p>{recordsLocally ? "Escolha o atendimento e deixe seu telefone para combinar a avaliação com a equipe." : "Escolha o atendimento ou ligue para combinar a avaliação com a equipe."}</p>
      <div className="final-actions">
        <Action href={appointmentHref}>Agendar avaliação</Action>
        <Action href={phoneHref} variant="outline">Agendar por telefone</Action>
      </div>
    </div>
  </section>;
}

export function Footer() {
  return <footer className="footer">
    <div className="wrap footer-main">
      <Brand />
      <nav aria-label="Navegação do rodapé">
        {navigation.map(({ id, label }) => <a key={id} href={`#${id}`}>{label}</a>)}
      </nav>
      <Action href={appointmentHref} variant="outline">Agendar avaliação</Action>
    </div>
    <div className="wrap footer-base">
      {professionalRegistration && <p>Cirurgiã-dentista · CRO-MG {professionalRegistration}</p>}
      <p>{site.street} · {site.city}, {site.state} · {site.postcode}</p>
      <a href="#contato">Seg–qui 08:00–18:30 · sex 08:00–18:00</a>
      <a href={phoneHref}>{site.phone}</a>
      <a className="instagram" href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram <span aria-hidden="true">↗</span></a>
    </div>
  </footer>;
}
