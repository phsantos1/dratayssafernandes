"use client";

import { useRef, useState, type FormEvent } from "react";
import { Eyebrow } from "@/components/ui";
import { serviceGroups, services, validPhone } from "@/data/services";

type Submission = { state: "idle" | "sending" | "sent" | "error"; message?: string };

export default function ServiceRequest({ phoneHref, phoneLabel, recordsLocally }: {
  phoneHref: string; phoneLabel: string; recordsLocally: boolean;
}) {
  const [selected, setSelected] = useState<string[]>([]);
  const [submission, setSubmission] = useState<Submission>({ state: "idle" });
  const [details, setDetails] = useState(false);
  const sending = useRef(false);
  const detailsTitle = useRef<HTMLLegendElement>(null);
  const servicesTitle = useRef<HTMLLegendElement>(null);
  const selection = services.filter((service) => selected.includes(service.id));

  function showDetails(show: boolean) {
    setSubmission({ state: "idle" });
    setDetails(show);
    window.requestAnimationFrame(() => {
      const title = (show ? detailsTitle : servicesTitle).current;
      if (!title) return;
      title.focus({ preventScroll: true });
      const { top } = title.getBoundingClientRect();
      if (top < 94 || top > window.innerHeight - 100) title.scrollIntoView({ block: "start" });
    });
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!recordsLocally || sending.current) return;
    if (!selected.length) {
      setSubmission({ state: "error", message: "Selecione pelo menos um serviço para continuar." });
      event.currentTarget.querySelector<HTMLInputElement>('.service-chip input')?.focus();
      return;
    }
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const phone = String(data.get("phone") ?? "").replace(/\D/g, "");
    const other = selected.includes("outro") ? String(data.get("other") ?? "").trim() : "";
    if (name.length < 2 || !validPhone(phone)) {
      setSubmission({ state: "error", message: "Confira seu nome e telefone com DDD." });
      event.currentTarget.querySelector<HTMLInputElement>(name.length < 2 ? "#request-name" : "#request-phone")?.focus();
      return;
    }
    sending.current = true;
    setSubmission({ state: "sending" });
    try {
      const response = await fetch("/atendimento", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, phone, services: selected, other }),
      });
      const result = await response.json();
      setSubmission({ state: response.ok ? "sent" : "error", message: result.message });
    } catch {
      setSubmission({ state: "error", message: "O pedido não foi registrado. Tente novamente ou ligue para a equipe." });
    } finally {
      sending.current = false;
    }
  }

  return <section className="treatments" id="tratamentos" tabIndex={-1} aria-labelledby="treatments-title">
    <div className="wrap request-layout">
      <div className="request-intro" data-reveal>
        <Eyebrow>Atendimento odontológico</Eyebrow>
        <h2 id="treatments-title">Qual cuidado <em>você procura?</em></h2>
        <p>{recordsLocally
          ? "Escolha o atendimento para sua avaliação. A equipe usa seu telefone para combinar um horário com você."
          : "Escolha o atendimento que procura e ligue para a equipe para combinar a avaliação."}</p>
        <div className="request-art" aria-hidden="true" />
        <a className="request-call" href={phoneHref}><span>Agendar por telefone</span> <strong>{phoneLabel}</strong><span aria-hidden="true">↗</span></a>
      </div>
      <div className="request-surface" id="agendar" tabIndex={-1}>
        {submission.state === "sent" ? <div className="request-success" role="status">
          <span className="request-check" aria-hidden="true">✓</span>
          <h3>Pedido registrado.</h3>
          <p>Você selecionou {selection.map((service) => service.label).join(", ")}.</p>
          <p>O próximo passo é combinar o dia e o horário da avaliação com a equipe.</p>
          <div className="request-success-actions">
            <a className="request-again" href={phoneHref}>Ligar para agendar</a>
            <button type="button" className="request-again" onClick={() => {
              setSelected([]);
              showDetails(false);
            }}>Fazer outro pedido <span aria-hidden="true">↗</span></button>
          </div>
        </div> : <form className="request-form" onSubmit={submit} aria-busy={submission.state === "sending"}>
          <ol className="request-progress" aria-label="Etapas do pedido">
            <li aria-current={!details ? "step" : undefined}>Serviços</li>
            <li aria-current={details ? "step" : undefined}>{recordsLocally ? "Contato" : "Ligação"}</li>
          </ol>
          <fieldset className="request-step" hidden={details} disabled={details}>
            <legend ref={servicesTitle} tabIndex={-1}>Solicite sua avaliação</legend>
            <p className="request-hint">Marque uma ou mais opções. Em dúvida, escolha “Outro”.</p>
            <div className="service-groups">
              {serviceGroups.map((group) => <div className="service-group" key={group.id} role="group" aria-labelledby={`group-${group.id}`}>
                <p className="service-group-title" id={`group-${group.id}`}>{group.label}</p>
                <div className="service-choices">
                  {services.filter((service) => service.group === group.id).map((service) => <label className="service-chip" key={service.id}>
                    <input type="checkbox" name="services" value={service.id} checked={selected.includes(service.id)}
                      onChange={(event) => {
                        const checked = event.currentTarget.checked;
                        setSelected((previous) => checked ? [...previous, service.id] : previous.filter((id) => id !== service.id));
                      }} />
                    <span className="service-chip-text"><i aria-hidden="true" />{service.label}</span>
                  </label>)}
                </div>
              </div>)}
            </div>
            <div className="request-footer">
              <p aria-live="polite">{selected.length > 0 && `${selected.length} ${selected.length === 1 ? "serviço selecionado" : "serviços selecionados"}`}</p>
              <button className="request-send" type="button" disabled={!selected.length} onClick={() => showDetails(true)}>
                Continuar <span aria-hidden="true">→</span>
              </button>
            </div>
          </fieldset>
          <fieldset className="request-step" hidden={!details} disabled={!details || submission.state === "sending"}>
            <legend ref={detailsTitle} tabIndex={-1}>{recordsLocally ? "Como podemos falar com você?" : "Ligue para agendar"}</legend>
            <p className="request-hint">{recordsLocally ? "Deixe seu nome e telefone para a equipe entrar em contato." : "Informe os serviços que você selecionou ao conversar com a equipe."}</p>
            <div className="request-summary">
              <span>{selection.map((service) => service.label).join(" · ")}</span>
              <button type="button" onClick={() => showDetails(false)}>Editar serviços</button>
            </div>
            {recordsLocally ? <><div className="request-fields">
              <label htmlFor="request-name">Seu nome<input id="request-name" name="name" autoComplete="name" placeholder="Nome completo" required maxLength={80} /></label>
              <label htmlFor="request-phone">Seu telefone<input id="request-phone" name="phone" type="tel" autoComplete="tel" placeholder="(00) 00000-0000" required maxLength={24} /></label>
              {selected.includes("outro") && <label className="request-other" htmlFor="request-other">Outro serviço <small>(opcional)</small>
                <input id="request-other" name="other" placeholder="Informe apenas o nome do serviço" maxLength={100} />
              </label>}
            </div>
            <div className="request-footer">
              <p>O horário é confirmado diretamente com a equipe.</p>
              <button className="request-send" type="submit" disabled={submission.state === "sending"}>
                {submission.state === "sending" ? "Enviando…" : "Enviar pedido de avaliação"} <span aria-hidden="true">↗</span>
              </button>
            </div></> : <div className="request-footer">
              <p>Confirme o dia e o horário durante a ligação.</p>
              <a className="request-send" href={phoneHref}>Ligar para {phoneLabel} <span aria-hidden="true">↗</span></a>
            </div>}
          </fieldset>
          {submission.state === "error" && <p className="request-error" role="alert">{submission.message}</p>}
        </form>}
      </div>
    </div>
  </section>;
}
