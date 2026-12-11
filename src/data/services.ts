export const services = [
  { id: "prevencao", label: "Prevenção", group: "rotina" },
  { id: "limpeza", label: "Limpeza", group: "rotina" },
  { id: "proteses", label: "Próteses", group: "reabilitacao" },
  { id: "aparelhos", label: "Aparelhos", group: "reabilitacao" },
  { id: "implantes", label: "Implantes", group: "reabilitacao" },
  { id: "abscesso-dental", label: "Abscesso dental", group: "avaliacao" },
  { id: "caries", label: "Cáries", group: "rotina" },
  { id: "bruxismo", label: "Bruxismo", group: "avaliacao" },
  { id: "outro", label: "Outro", group: "avaliacao" },
] as const;

export const serviceGroups = [
  { id: "rotina", label: "Cuidados do dia a dia" },
  { id: "reabilitacao", label: "Reabilitação e alinhamento" },
  { id: "avaliacao", label: "Desconfortos e outras necessidades" },
] as const;

export function validPhone(value: string) {
  return /^(?:55)?[1-9]\d(?:[2-9]\d{7}|9\d{8})$/.test(value);
}
