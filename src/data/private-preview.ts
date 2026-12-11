import { isPrivatePreview } from "./site";

export function isLocalPreview(headers: Headers) {
  const host = headers.get("host") ?? "";
  return isPrivatePreview()
    && /^(127\.0\.0\.1|localhost)(:\d+)?$/i.test(host)
    && !headers.has("forwarded")
    && (!headers.has("x-forwarded-host") || headers.get("x-forwarded-host") === host)
    && (!headers.has("x-forwarded-for") || ["127.0.0.1", "::1", "::ffff:127.0.0.1"].includes(headers.get("x-forwarded-for") ?? ""));
}
