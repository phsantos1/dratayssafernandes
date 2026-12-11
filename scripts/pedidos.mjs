import { readdir, readFile } from "node:fs/promises";
import { resolve } from "node:path";

const directory = resolve(process.env.TAYSSA_REQUEST_DIR ?? "../../work/pedidos");
try {
  const names = await readdir(directory);
  const orders = await Promise.all(names.filter((name) => /^[\da-f-]{36}\.json$/.test(name)).map(async (name) =>
    JSON.parse(await readFile(resolve(directory, name), "utf8"))));
  if (!orders.length) console.log("Nenhum pedido registrado.");
  else console.table(orders.sort((a, b) => b.receivedAt.localeCompare(a.receivedAt)).map((order) => ({
    recebido: new Intl.DateTimeFormat("pt-BR", {
      dateStyle: "short", timeStyle: "short", timeZone: "America/Sao_Paulo",
    }).format(new Date(order.receivedAt)),
    nome: order.name,
    telefone: order.phone,
    serviços: order.services.join(", "),
    outro: order.other ?? "",
  })));
} catch (error) {
  if (error.code === "ENOENT") console.log("Nenhum pedido registrado.");
  else {
    console.error("Não foi possível abrir os pedidos:", error.message);
    process.exitCode = 1;
  }
}
