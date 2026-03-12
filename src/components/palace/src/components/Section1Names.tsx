// Section1Names — Bride & Groom name display (Framer: framer-1n4pw8h-container)
// Edit here to change: name typography, "WEDS" text, font sizes per breakpoint
import type { CSSProperties } from "react";

interface Props {
  groomName: string;
  brideName: string;
  variant?: "desktop" | "phone";
}

export default function Section1Names({ groomName, brideName, variant = "desktop" }: Props) {
  const isPhone = variant === "phone";
  return (
    <div className="framer-1n4pw8h-container">
      <div
        className={`framer-xV8x9 framer-1ye14in ${isPhone ? "framer-v-44dp68" : "framer-v-1ye14in"}`}
        data-framer-name={isPhone ? "Phone" : "Desktop"}
        style={{
          width: "100%",
          willChange: "transform",
          opacity: "1",
          transform: "none",
        }}
      >
        {/* ── Groom name ── */}
        <div
          className="framer-1o4ssdi"
          data-framer-appear-id="1o4ssdi"
          data-framer-component-type="RichTextContainer"
          style={
            {
              "--extracted-a0htzi": "rgb(243, 236, 186)",
              "--framer-link-text-color": "rgb(0, 153, 255)",
              "--framer-link-text-decoration": "underline",
              willChange: "transform",
              opacity: "1",
              transform: "translateY(400px) rotate(12deg)",
            } as CSSProperties
          }
        >
          <h3
            className="framer-text"
            style={
              {
                "--font-selector": "R0Y7Q29ybW9yYW50LXJlZ3VsYXI=",
                "--framer-font-family": '"Cormorant", "Cormorant Placeholder", serif',
                "--framer-font-size": isPhone ? "60px" : "100px",
                "--framer-letter-spacing": "-0.01em",
                "--framer-line-height": "60px",
                "--framer-text-alignment": "center",
                "--framer-text-color": "var(--extracted-a0htzi, rgb(243, 236, 186))",
                "--framer-text-transform": "uppercase",
              } as CSSProperties
            }
          >
            {groomName}
          </h3>
        </div>

        {/* ── "WEDS" text ── */}
        <div
          className="framer-1hhl4i8"
          data-framer-appear-id="1hhl4i8"
          data-framer-component-type="RichTextContainer"
          style={
            {
              "--extracted-1of0zx5": "rgb(243, 236, 186)",
              "--framer-link-text-color": "rgb(0, 153, 255)",
              "--framer-link-text-decoration": "underline",
              willChange: "transform",
              opacity: "1",
              transform: "translateY(400px) rotate(15deg)",
            } as CSSProperties
          }
        >
          <h2
            className="framer-text"
            style={
              {
                "--font-selector": "R0Y7Q29ybW9yYW50LXJlZ3VsYXI=",
                "--framer-font-family": '"Cormorant", "Cormorant Placeholder", serif',
                "--framer-font-size": isPhone ? "25px" : "42px",
                "--framer-letter-spacing": "0.42em",
                "--framer-line-height": isPhone ? "27px" : "60px",
                "--framer-text-alignment": "center",
                "--framer-text-color": "var(--extracted-1of0zx5, rgb(243, 236, 186))",
              } as CSSProperties
            }
          >
            WEDS
          </h2>
        </div>

        {/* ── Bride name ── */}
        <div
          className="framer-1gkd8xc"
          data-framer-appear-id="1gkd8xc"
          data-framer-component-type="RichTextContainer"
          style={
            {
              "--extracted-a0htzi": "rgb(243, 236, 186)",
              "--framer-link-text-color": "rgb(0, 153, 255)",
              "--framer-link-text-decoration": "underline",
              willChange: "transform",
              opacity: "1",
              transform: "translateY(400px) rotate(-10deg)",
            } as CSSProperties
          }
        >
          <h3
            className="framer-text"
            style={
              {
                "--font-selector": "R0Y7Q29ybW9yYW50LXJlZ3VsYXI=",
                "--framer-font-family": '"Cormorant", "Cormorant Placeholder", serif',
                "--framer-font-size": isPhone ? "60px" : "100px",
                "--framer-letter-spacing": "-0.01em",
                "--framer-line-height": "60px",
                "--framer-text-alignment": "center",
                "--framer-text-color": "var(--extracted-a0htzi, rgb(243, 236, 186))",
                "--framer-text-transform": "uppercase",
              } as CSSProperties
            }
          >
            {brideName}
          </h3>
        </div>
      </div>
    </div>
  );
}
