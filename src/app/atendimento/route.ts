import { randomUUID } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import { isAbsolute, relative, resolve, sep } from "node:path";
import { services, validPhone } from "@/data/services";
import { recordsAppointmentsLocally } from "@/data/site";

const serviceNames = new Map<string, string>(services.map(({ id, label }) => [id, label]));
const response = (status: number, message: string) => Response.json({ message }, {
  status, headers: { "Cache-Control": "no-store" },
});

export async function POST(request: Request) {
  if (!recordsAppointmentsLocally()) return response(404, "Combine a avaliação pelo telefone informado no site.");
  const host = request.headers.get("host");
  const origin = request.headers.get("origin");
  const expectedOrigin = process.env.SITE_URL ? new URL(process.env.SITE_URL).origin : null;
  const observedUrl = new URL(request.url);
  if (!origin || (origin !== expectedOrigin && origin !== observedUrl.origin
      && origin !== `http://${host}` && origin !== `https://${host}`)
      || request.headers.get("sec-fetch-site") === "cross-site") {
    return response(403, "Abra o formulário na própria página para enviar.");
  }
  if (!request.headers.get("content-type")?.startsWith("application/json")) return response(415, "Formato inválido.");

  const reader = request.body?.getReader();
  if (!reader) return response(400, "O pedido está vazio.");
  const decoder = new TextDecoder();
  let raw = "";
  let bytes = 0;
  try {
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 2048) {
        await reader.cancel();
        return response(413, "O pedido excede o tamanho permitido.");
      }
      raw += decoder.decode(value, { stream: true });
    }
    raw += decoder.decode();
  } catch {
    return response(400, "Não foi possível ler o pedido.");
  }

  let data: Record<string, unknown>;
  try {
    data = JSON.parse(raw);
    if (!data || typeof data !== "object" || Array.isArray(data)) throw Error();
  } catch {
    return response(400, "O pedido tem um formato inválido.");
  }
  const name = typeof data.name === "string" ? data.name.trim().replace(/\s+/g, " ") : "";
  const phone = typeof data.phone === "string" ? data.phone.replace(/\D/g, "") : "";
  if (!Array.isArray(data.services) || !data.services.length || data.services.length > services.length
    || !data.services.every((service) => typeof service === "string" && serviceNames.has(service))) {
    return response(422, "Escolha pelo menos um serviço da lista.");
  }
  if (name.length < 2 || name.length > 80 || !validPhone(phone)) {
    return response(422, "Confira seu nome e telefone com DDD.");
  }
  const other = data.services.includes("outro") && typeof data.other === "string" ? data.other.trim().replace(/\s+/g, " ") : "";
  if (other.length > 100) return response(422, "Resuma o nome do outro serviço em até 100 caracteres.");

  const project = process.cwd();
  const directory = resolve(/* turbopackIgnore: true */ process.env.TAYSSA_REQUEST_DIR ?? resolve(project, "../../work/pedidos"));
  const fromProject = relative(project, directory);
  if (!fromProject || !(fromProject === ".." || fromProject.startsWith(`..${sep}`) || isAbsolute(fromProject))) {
    return response(500, "O recebimento de pedidos está indisponível. Você pode ligar para agendar.");
  }
  const id = randomUUID();
  try {
    await mkdir(directory, { recursive: true, mode: 0o700 });
    await writeFile(resolve(directory, `${id}.json`), JSON.stringify({
      id, receivedAt: new Date().toISOString(), name, phone,
      services: [...new Set<string>(data.services)].map((service) => serviceNames.get(service)),
      ...(other ? { other } : {}),
    }, null, 2), { flag: "wx", mode: 0o600 });
    return response(201, "Seu pedido de atendimento foi registrado.");
  } catch {
    return response(503, "Não foi possível registrar agora. Tente novamente ou ligue para agendar.");
  }
}
