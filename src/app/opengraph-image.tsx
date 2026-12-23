import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { site } from "@/lib/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Fonts are copied into /assets so they're bundled with the deployment
const anek = await readFile(join(process.cwd(), "assets/fonts/anek-latin-latin-700-normal.woff"));
const mukta = await readFile(join(process.cwd(), "assets/fonts/mukta-latin-400-normal.woff"));
const mark = `data:image/png;base64,${await readFile(join(process.cwd(), "public/icon-512.png"), "base64")}`;

export default async function OpengraphImage() {
  const flowers = Array.from({ length: 15 });
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-end",
          background: "#edf3ef",
          padding: "0 80px 70px",
          position: "relative",
          fontFamily: "Mukta",
        }}
      >
        {/* toran */}
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, display: "flex", justifyContent: "space-between", padding: "0 20px" }}>
          {flowers.map((_, i) => (
            <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", marginTop: 10 + 40 * Math.sin((Math.PI * i) / 14) }}>
              {i % 2 === 0 ? (
                <>
                  <div style={{ width: 34, height: 34, borderRadius: 34, background: "#e9a23b" }} />
                  <div style={{ width: 24, height: 24, borderRadius: 24, background: "#f0b24c", marginTop: 4 }} />
                </>
              ) : (
                <div style={{ width: 26, height: 64, borderRadius: "50% 50% 50% 50% / 30% 30% 70% 70%", background: "#1e5b47" }} />
              )}
            </div>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          {/* eslint-disable-next-line @next/next/no-img-element -- ImageResponse only supports <img> */}
          <img src={mark} alt="" width={96} height={96} />
          <div style={{ fontFamily: "Anek", fontSize: 44, color: "#1e5b47" }}>{site.name}</div>
        </div>
        <div style={{ fontFamily: "Anek", fontSize: 84, lineHeight: 1, color: "#143f31", marginTop: 26 }}>
          Care for your family, at your doorstep.
        </div>
        <div style={{ fontSize: 34, color: "#4a5568", marginTop: 22 }}>
          Nurses · Patient care · Elderly care · Baby care · Maids & cooks
        </div>
        <div style={{ fontSize: 30, color: "#1c2638", marginTop: 14 }}>
          {`${site.cities.join(" & ")} · ${site.phoneDisplay}`}
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Anek", data: anek, weight: 700, style: "normal" },
        { name: "Mukta", data: mukta, weight: 400, style: "normal" },
      ],
    },
  );
}
