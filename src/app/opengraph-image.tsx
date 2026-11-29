import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

// Imagem que aparece quando o site é compartilhado (WhatsApp, LinkedIn, Google...)
export const alt = "NZD Contabilidade — Contabilidade consultiva";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function Image() {
  const logo = await readFile(join(process.cwd(), "public/logo.png"), "base64");

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f7f4ee",
          padding: "72px 80px",
          borderBottom: "18px solid #cb8e3a",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/png;base64,${logo}`} width={300} height={195} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 64, fontWeight: 700, color: "#022e24", lineHeight: 1.1, letterSpacing: -1 }}>
            Contabilidade consultiva para quem pensa grande.
          </div>
          <div style={{ marginTop: 24, fontSize: 30, color: "#0b5c46" }}>
            Volta Redonda/RJ · Atendimento em todo o Brasil
          </div>
        </div>
      </div>
    ),
    size,
  );
}
