export const domain = process.env.SITE_URL
  ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : undefined);

export const professionalRegistration = process.env.TAYSSA_CRO_MG?.match(/^\d{3,8}$/)?.[0];

export function recordsAppointmentsLocally() {
  return !process.env.VERCEL_ENV && process.env.VERCEL !== "1" && process.env.TAYSSA_BOOKING_MODE !== "phone";
}

export const site = {
  name: "Dra. Tayssa Fernandes",
  title: "Dra. Tayssa Fernandes | Dentista em Formiga, MG",
  description: "Solicite uma avaliação odontológica com a Dra. Tayssa Fernandes em Formiga, MG. Escolha o atendimento ou ligue para combinar um horário.",
  phone: "(37) 99951-5919",
  internationalPhone: "+5537999515919",
  instagram: "https://www.instagram.com/dratayssafernandes/",
  street: "R. João Vaz, 31 — Centro",
  city: "Formiga",
  state: "MG",
  postcode: "35570-116",
  whatsappEnabled: false,
  whatsappMessage: "Olá, equipe da Dra. Tayssa! Gostaria de agendar uma avaliação odontológica. Podem me informar, por favor, os dias e horários disponíveis? Agradeço a atenção!",
  hours: [
    { label: "Segunda a quinta", days: ["Monday", "Tuesday", "Wednesday", "Thursday"], opens: "08:00", closes: "18:30" },
    { label: "Sexta-feira", days: ["Friday"], opens: "08:00", closes: "18:00" },
  ],
};

export const phoneHref = `tel:${site.internationalPhone}`;
export const appointmentHref = "#agendar";
export const whatsappHref = site.whatsappEnabled
  ? `https://wa.me/${site.internationalPhone.slice(1)}?text=${encodeURIComponent(site.whatsappMessage)}`
  : null;
const mapAddress = encodeURIComponent(`${site.street.replace(" — ", ", ")}, ${site.city}, ${site.state}, ${site.postcode}, Brasil`);
export const mapHref = `https://www.google.com/maps/search/?api=1&query=${mapAddress}`;
export const mapDirectionsHref = `https://www.google.com/maps/dir/?api=1&destination=${mapAddress}`;
export const mapEmbedHref = `https://www.google.com/maps?q=${mapAddress}&z=16&hl=pt-BR&output=embed`;

export const navigation = [
  { id: "como-agendar", label: "Como agendar" },
  { id: "agendar", label: "Atendimentos" },
  { id: "sobre", label: "Sobre a Dra." },
  { id: "contato", label: "Localização" },
];

export function bookingFaq(recordsLocally: boolean) {
  return [
  { question: "Como agendo uma avaliação?", answer: recordsLocally
    ? "Escolha o atendimento, informe seu nome e telefone e envie o pedido. Você também pode agendar por telefone."
    : "Escolha o atendimento que procura e ligue para a equipe. Informe sua escolha e combine um horário.", link: { href: appointmentHref, text: "Solicitar avaliação" } },
  { question: "Quando meu horário fica confirmado?", answer: "Confirme o dia e a hora da avaliação diretamente com a equipe." },
  { question: "E se eu estiver em dúvida sobre qual atendimento escolher?", answer: "Selecione “Outro” e diga brevemente o que procura. Você pode esclarecer suas dúvidas com a equipe ao combinar a avaliação.", link: { href: appointmentHref, text: "Escolher atendimento" } },
  { question: "Posso combinar a avaliação por telefone?", answer: "Sim. Ligue durante o horário de atendimento para conversar com a equipe e consultar a disponibilidade.", link: { href: phoneHref, text: site.phone } },
  { question: "Onde fica o consultório?", answer: `${site.street}, ${site.city} — ${site.state}, CEP ${site.postcode}.`, link: { href: mapHref, text: "Abrir no mapa" } },
  ];
}

export function isPrivatePreview() {
  return process.env.TAYSSA_PRIVATE_PREVIEW === "1";
}
