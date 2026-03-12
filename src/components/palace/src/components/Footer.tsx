import type { CSSProperties } from "react";

import CountdownTimer from "./CountdownTimer";
import { usePalaceData } from "../hooks/usePalaceData";

export default function Footer() {
  const data = usePalaceData();
  return (
    <>
      <div className="ssr-variant hidden-111y3eh">
        <div className="framer-yu00m3" data-framer-name="Footer">
          <div
            data-framer-background-image-wrapper="true"
            style={{
              position: "absolute",
              borderRadius: "inherit",
              cornerShape: "inherit",
              top: "0",
              right: "0",
              bottom: "0",
              left: "0",
            }}
          >
            <img
              alt=""
              decoding="async"
              height="1620"
              sizes="(min-width: 1200px) min(100vw, 1500px), (min-width: 810px) and (max-width: 1199.98px) min(100vw, 1500px)"
              src="/images/fimg.webp"
              srcset=""
              style={{
                display: "block",
                width: "100%",
                height: "100%",
                borderRadius: "inherit",
                cornerShape: "inherit",
                objectPosition: "center",
                objectFit: "cover",
              }}
              width="1536"
            />
          </div>
          <div className="framer-10gdk3b">
            <div className="ssr-variant">
              <div
                className="framer-1h9vu7t"
                data-framer-name="Vintage car"
                style={{ transform: "translateX(-50%)" }}
              >
                <div
                  data-framer-background-image-wrapper="true"
                  style={{
                    position: "absolute",
                    borderRadius: "inherit",
                    cornerShape: "inherit",
                    top: "0",
                    right: "0",
                    bottom: "0",
                    left: "0",
                  }}
                >
                  <img
                    alt=""
                    decoding="async"
                    height="738"
                    sizes="(min-width: 1200px) 1236px, (min-width: 810px) and (max-width: 1199.98px) 1510px, (max-width: 809.98px) 788px"
                    src="/images/bridegroom.png"
                    srcset=""
                    style={{
                      display: "block",
                      width: "100%",
                      height: "100%",
                      borderRadius: "inherit",
                      cornerShape: "inherit",
                      objectPosition: "center",
                      objectFit: "contain",
                    }}
                    width="738"
                  />
                </div>
              </div>
            </div>
          </div>
          <div
            className="framer-19v9d9a"
            data-framer-name="Content"
            id="bride-and-groom-1"
          >
            <div className="framer-19dt1y">
              <div
                className="framer-fb5zsc"
                data-framer-name="Heading and countdown"
              >
                <div
                  className="framer-28tn6q"
                  data-framer-component-type="RichTextContainer"
                  data-framer-name="Title"
                  style={{ transform: "none" }}
                >
                  <p
                    className="framer-text"
                    style={
                      {
                        "--font-selector":
                          "R0Y7Q29ybW9yYW50IFVwcmlnaHQtcmVndWxhcg==",
                        "--framer-font-family":
                          '"Cormorant Upright", "Cormorant Upright Placeholder", serif',
                        "--framer-font-size": "40px",
                        "--framer-line-height": "100.1%",
                        "--framer-text-alignment": "center",
                        "--framer-text-color": "rgb(231, 147, 0)",
                      } as CSSProperties
                    }
                  >
                    The countdown begins
                  </p>
                </div>
                <div className="framer-1exouvu-container">
                  <CountdownTimer
                    targetDate={data.countdownTarget}
                  />
                </div>
              </div>
              <div className="framer-1qbwt8e-container">
                <div
                  className="framer-Zfszz framer-1v45h18 framer-v-1v45h18"
                  data-framer-name="Desktop"
                  style={{ width: "100%" }}
                >
                  <div className="framer-1y7r59s">
                    <div
                      className="framer-9dn961"
                      data-framer-component-type="RichTextContainer"
                      data-framer-name="Our families are excited that you are able to join us in celebrating what we hope will be one of the happiest days of our lives."
                      style={
                        {
                          "--extracted-r6o4lv": "rgb(231, 147, 0)",
                          "--framer-paragraph-spacing": "0px",
                          transform: "none",
                        } as CSSProperties
                      }
                    >
                      <p
                        className="framer-text"
                        style={
                          {
                            "--font-selector":
                              "R0Y7Q29ybW9yYW50IFVwcmlnaHQtcmVndWxhcg==",
                            "--framer-font-family":
                              '"Cormorant Upright", "Cormorant Upright Placeholder", serif',
                            "--framer-font-size": "14px",
                            "--framer-text-alignment": "center",
                            "--framer-text-color":
                              "var(--extracted-r6o4lv, rgb(231, 147, 0))",
                          } as CSSProperties
                        }
                      >
                        Our families are excited that you are able to join us in
                        celebrating what we hope will be one of the happiest
                        days of our lives.{" "}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="framer-1gpx0qk">
                <div
                  className="framer-zq88nu"
                  data-framer-component-type="RichTextContainer"
                  data-framer-name="Copyright"
                  style={{ transform: "none" }}
                >
                  <p
                    className="framer-text"
                    style={
                      {
                        "--font-selector":
                          "R0Y7Q29ybW9yYW50IFVwcmlnaHQtcmVndWxhcg==",
                        "--framer-font-family":
                          '"Cormorant Upright", "Cormorant Upright Placeholder", serif',
                        "--framer-font-size": "14px",
                        "--framer-text-alignment": "center",
                        "--framer-text-color": "rgb(231, 147, 0)",
                      } as CSSProperties
                    }
                  >
                    {/* {data.copyrightText} */}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="ssr-variant hidden-4tov0q hidden-faqwma">
        <div className="framer-yu00m3" data-framer-name="Footer">
          <div
            data-framer-background-image-wrapper="true"
            style={{
              position: "absolute",
              borderRadius: "inherit",
              cornerShape: "inherit",
              top: "0",
              right: "0",
              bottom: "0",
              left: "0",
            }}
          >
            <img
              alt=""
              decoding="async"
              height="2043"
              sizes="(max-width: 809.98px) min(100vw, 1500px)"
              src="/images/fimg.webp"
              srcset=""
              style={{
                display: "block",
                width: "100%",
                height: "100%",
                borderRadius: "inherit",
                cornerShape: "inherit",
                objectPosition: "center",
                objectFit: "cover",
              }}
              width="596"
            />
          </div>
          <div className="framer-10gdk3b">
            <div
              className="framer-1h9vu7t"
              data-framer-name="Vintage car"
              style={{ transform: "translateX(-50%)" }}
            >
              <div
                data-framer-background-image-wrapper="true"
                style={{
                  position: "absolute",
                  borderRadius: "inherit",
                  cornerShape: "inherit",
                  top: "0",
                  right: "0",
                  bottom: "0",
                  left: "0",
                }}
              >
                <img
                  alt=""
                  decoding="async"
                  height="738"
                  sizes="(min-width: 1200px) 1236px, (min-width: 810px) and (max-width: 1199.98px) 1510px, (max-width: 809.98px) 788px"
                  src="/images/bridegroom.png"
                  srcset=""
                  style={{
                    display: "block",
                    width: "100%",
                    height: "100%",
                    borderRadius: "inherit",
                    cornerShape: "inherit",
                    objectPosition: "center",
                    objectFit: "contain",
                  }}
                  width="738"
                />
              </div>
            </div>
          </div>
          <div
            className="framer-19v9d9a"
            data-framer-name="Content"
            id="bride-and-groom-1"
          >
            <div className="framer-19dt1y">
              <div
                className="framer-fb5zsc"
                data-framer-name="Heading and countdown"
              >
                <div
                  className="framer-28tn6q"
                  data-framer-component-type="RichTextContainer"
                  data-framer-name="Title"
                  style={{ transform: "none" }}
                >
                  <p
                    className="framer-text"
                    style={
                      {
                        "--font-selector":
                          "R0Y7Q29ybW9yYW50IFVwcmlnaHQtcmVndWxhcg==",
                        "--framer-font-family":
                          '"Cormorant Upright", "Cormorant Upright Placeholder", serif',
                        "--framer-font-size": "53px",
                        "--framer-line-height": "100.1%",
                        "--framer-text-alignment": "center",
                        "--framer-text-color": "rgb(231, 147, 0)",
                      } as CSSProperties
                    }
                  >
                    The countdown begins
                  </p>
                </div>
                <div className="framer-1exouvu-container">
                  <CountdownTimer
                    targetDate={data.countdownTarget}
                  />
                </div>
              </div>
              <div className="framer-1qbwt8e-container">
                <div
                  className="framer-Zfszz framer-1v45h18 framer-v-1v45h18"
                  data-framer-name="Desktop"
                  style={{ width: "100%" }}
                >
                  <div className="framer-1y7r59s">
                    <div
                      className="framer-9dn961"
                      data-framer-component-type="RichTextContainer"
                      data-framer-name="Our families are excited that you are able to join us in celebrating what we hope will be one of the happiest days of our lives."
                      style={
                        {
                          "--extracted-r6o4lv": "rgb(231, 147, 0)",
                          "--framer-paragraph-spacing": "0px",
                          transform: "none",
                        } as CSSProperties
                      }
                    >
                      <p
                        className="framer-text"
                        style={
                          {
                            "--font-selector":
                              "R0Y7Q29ybW9yYW50IFVwcmlnaHQtcmVndWxhcg==",
                            "--framer-font-family":
                              '"Cormorant Upright", "Cormorant Upright Placeholder", serif',
                            "--framer-font-size": "14px",
                            "--framer-text-alignment": "center",
                            "--framer-text-color":
                              "var(--extracted-r6o4lv, rgb(231, 147, 0))",
                          } as CSSProperties
                        }
                      >
                        Our families are excited that you are able to join us in
                        celebrating what we hope will be one of the happiest
                        days of our lives.{" "}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="framer-1gpx0qk">
                <div
                  className="framer-zq88nu"
                  data-framer-component-type="RichTextContainer"
                  data-framer-name="Copyright"
                  style={{ transform: "none" }}
                >
                  <p
                    className="framer-text"
                    style={
                      {
                        "--font-selector":
                          "R0Y7Q29ybW9yYW50IFVwcmlnaHQtcmVndWxhcg==",
                        "--framer-font-family":
                          '"Cormorant Upright", "Cormorant Upright Placeholder", serif',
                        "--framer-font-size": "14px",
                        "--framer-text-alignment": "center",
                        "--framer-text-color": "rgb(231, 147, 0)",
                      } as CSSProperties
                    }
                  >
                    {data.copyrightText}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
