import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_ALT = "Dudes Remove: Got something funky? We can remove that junky. Junk hauling made simple. 289-670-1700, @dudesremove.";

const dir = join(process.cwd(), "src/assets/og");
const [b800i, b800, b600i, inter, mono] = await Promise.all([
  readFile(join(dir, "Barlow-800i.woff")),
  readFile(join(dir, "Barlow-800.woff")),
  readFile(join(dir, "Barlow-600i.woff")),
  readFile(join(dir, "Inter-500.woff")),
  readFile(join(dir, "Mono-700.woff")),
]);
const logo = `data:image/png;base64,${(await readFile(join(dir, "logo.png"))).toString("base64")}`;

const LIME = "#A3E635";
const BRUSH =
  "M6 22c3-5 1-9 9-10 30-3 62-6 96-6 50 0 98 1 146-1 38-2 77-3 118 0 9 1 18 2 21 7 2 4-3 6-1 9 3 4 4 9-2 12-3 2 1 6-3 9-6 5-21 4-31 5-56 4-112 6-168 6-49 0-99 1-147-1-14-1-30 0-41-4-6-2-2-6-5-9-4-4 1-6 0-9-2-4 6-5 3-8z";

function Brush({ w, h }: { w: number; h: number }) {
  return (
    <svg width={w} height={h} viewBox="0 0 400 60" preserveAspectRatio="none">
      <path d={BRUSH} fill={LIME} />
      <path d="M28 53c60 2 120 3 180 1 50-1 100-3 150-1l-2 3c-60-1-120 1-180 2-50 0-100-1-148-2z" fill={LIME} opacity="0.55" />
    </svg>
  );
}

export function renderOg() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#070807", color: "#F8FAFC", fontFamily: "Barlow" }}>
        <div style={{ position: "absolute", inset: 0, display: "flex", backgroundImage: "linear-gradient(rgba(163,230,53,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(163,230,53,0.07) 1px, transparent 1px)", backgroundSize: "60px 60px" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", backgroundImage: "linear-gradient(215deg, rgba(163,230,53,0.26) 0%, rgba(163,230,53,0) 38%)" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", backgroundImage: "linear-gradient(20deg, rgba(163,230,53,0.14) 0%, rgba(163,230,53,0) 30%)" }} />

        {/* emblem */}
        <div style={{ position: "absolute", left: 66, top: 40, display: "flex" }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={logo} width={124} height={124} alt="" style={{ borderRadius: 999 }} />
        </div>

        <div style={{ position: "absolute", right: 72, top: 78, display: "flex", alignItems: "center", gap: 10, border: "2px solid rgba(163,230,53,0.5)", borderRadius: 999, padding: "10px 22px", fontFamily: "Mono", fontSize: 20, color: LIME, letterSpacing: 3 }}>
          JUNK HAULING MADE SIMPLE.
        </div>

        {/* headline */}
        <div style={{ position: "absolute", left: 72, top: 192, display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 66, fontWeight: 800, fontStyle: "italic", color: LIME, lineHeight: 1 }}>GOT SOMETHING FUNKY?</div>
          <div style={{ display: "flex", fontSize: 128, fontWeight: 800, fontStyle: "italic", lineHeight: 0.92, marginTop: 10 }}>WE CAN REMOVE</div>
          <div style={{ display: "flex", alignItems: "center", fontSize: 128, fontWeight: 800, fontStyle: "italic", lineHeight: 0.92 }}>
            <span>THAT</span>
            <div style={{ display: "flex", position: "relative", marginLeft: 26, padding: "0 18px" }}>
              <div style={{ position: "absolute", left: 0, top: 10, display: "flex", transform: "rotate(-2deg)" }}>
                <Brush w={430} h={118} />
              </div>
              <span style={{ color: "#070807" }}>JUNKY.</span>
            </div>
          </div>
        </div>

        {/* status bar */}
        <div style={{ position: "absolute", left: 72, right: 72, bottom: 54, display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: "2px solid rgba(163,230,53,0.25)", paddingTop: 26 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: "Mono", fontSize: 34, color: "#F8FAFC" }}>
            <div style={{ width: 14, height: 14, borderRadius: 999, background: LIME, display: "flex" }} />
            289-670-1700 • @DUDESREMOVE
          </div>
          <div style={{ display: "flex", fontFamily: "Inter", fontSize: 20, color: "#A1A1AA" }}>Furniture · Household · Yard · Reno · Office</div>
        </div>
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [
        { name: "Barlow", data: b800i, weight: 800, style: "italic" },
        { name: "Barlow", data: b800, weight: 800, style: "normal" },
        { name: "Barlow", data: b600i, weight: 600, style: "italic" },
        { name: "Inter", data: inter, weight: 500, style: "normal" },
        { name: "Mono", data: mono, weight: 700, style: "normal" },
      ],
    },
  );
}
