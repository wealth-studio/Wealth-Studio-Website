import { readFileSync } from "node:fs";
import { join } from "node:path";
import Script from "next/script";

// Keep the supplied portfolio markup and visual system intact while Next.js
// provides the server routes required for the contact form and private admin.
const source = readFileSync(join(process.cwd(), "index.html"), "utf8");
const pageMarkup = source.match(/<body[^>]*>([\s\S]*?)<\/body>/i)?.[1]
  ?.replace(/<script[^>]*src=["']script\.js["'][^>]*><\/script>/i, "") ?? "";

export default function HomePage() {
  return <><div dangerouslySetInnerHTML={{ __html: pageMarkup }} /><Script src="/script.js" strategy="afterInteractive" /></>;
}
