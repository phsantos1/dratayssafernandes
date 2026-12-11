import { readFile } from "node:fs/promises";
import { resolve } from "node:path";
import { isLocalPreview } from "@/data/private-preview";

export async function GET(request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const directory = process.env.TAYSSA_PRIVATE_DIR;
  const local = isLocalPreview(request.headers);
  const origin = request.headers.get("sec-fetch-site");
  if (!local || !directory || (origin && origin !== "same-origin" && origin !== "none")
      || !/^(?:(?:antes|depois)-[1-4]|familia|paciente|crian)\.webp$/.test(file)) {
    return new Response(null, { status: 404 });
  }
  try {
    const content = await readFile(resolve(directory, file));
    return new Response(new Uint8Array(content), {
      headers: {
        "Content-Type": "image/webp",
        "Cache-Control": "private, no-store",
        "Cross-Origin-Resource-Policy": "same-origin",
        "X-Robots-Tag": "noindex, noimageindex",
      },
    });
  } catch {
    return new Response(null, { status: 404 });
  }
}
