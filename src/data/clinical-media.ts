import release from "./clinical-release.json";

const caseIds = [1, 2, 3, 4];
const photoIds = ["paciente", "familia", "crian"] as const;

export function clinicalMedia(preview: boolean, registration?: string) {
  return {
    base: preview ? "/media-local" : "/media/clinico",
    caseIds: preview ? caseIds : registration ? caseIds.filter((id) => (release.caseIds as number[]).includes(id)) : [],
    photos: preview ? [...photoIds] : registration ? photoIds.filter((id) => (release.photos as string[]).includes(id)) : [],
  };
}

export type ClinicalMedia = ReturnType<typeof clinicalMedia>;
