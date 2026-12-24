import { ImageResponse } from "next/og";
import { profile } from "@/lib/content";

export const alt = `${profile.name} | ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          width: "100%",
          height: "100%",
          padding: "0 88px",
          backgroundColor: "#f1ead9",
          color: "#0e1b30",
        }}
      >
        <div style={{ width: 80, height: 6, backgroundColor: "#23478c" }} />
        <div style={{ marginTop: 24, fontSize: 76, fontWeight: 700 }}>
          {profile.name}
        </div>
        <div style={{ marginTop: 12, fontSize: 34 }}>{profile.title}</div>
      </div>
    ),
    size,
  );
}
