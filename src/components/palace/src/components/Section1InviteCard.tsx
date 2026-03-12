// Section1InviteCard — Mantra, Ganesha image, blessings, parents, invite text
// (Framer: framer-1c97cg7)
// ──────────────────────────────────────────────────────
// EDIT HERE to change:
//   blessing        — Sanskrit mantra / opening verse
//   groomFamilyBlessing — "With the blessings of <ancestors>"
//   groomParents    — groom's parents names
//   brideParents    — bride's parents names
//   inviteText      — "You to join us in the wedding celebrations of"
//   groomName/brideName — shown large in the middle of the card
// ──────────────────────────────────────────────────────
import type { CSSProperties } from "react";
import "./invitationHero.css"
interface Props {
  blessing: string;
  groomFamilyBlessing: string;
  groomParents: string;
  brideParents: string;
  inviteText: string;
  groomName: string;
  brideName: string;
  variant?: "desktop" | "phone";
}

export default function Section1InviteCard({
  blessing,
  groomFamilyBlessing,
  groomParents,
  brideParents,
  inviteText,
  groomName,
  brideName,
  variant = "desktop",
}: Props) {
  const isPhone = variant === "phone";

  return (
    <div className="invitation-contain">
    <div className="framer-1c97cg7" data-framer-name="Invite" id="invite">

      {/* ── Blessing mantra (ॐ श्री गणेशाय नमः) ── */}
      <div className="framer-kb210z-container">
        <div
          className="framer-u4CZt framer-1xvuffd framer-v-1xvuffd"
          data-framer-name="Variant 1"
          style={{ width: "100%" }}
        >
          <div className="framer-4ipfp3">
            <div
              className="framer-q8es40"
              data-framer-component-type="RichTextContainer"
              data-framer-name="ॐ श्री गणेशाय नम"
              style={
                {
                  "--extracted-r6o4lv": "rgb(243, 236, 186)",
                  "--framer-paragraph-spacing": "0px",
                  transform: "none",
                } as CSSProperties
              }
            >
              <p
                className="framer-text"
                style={
                  {
                    "--font-selector": "R0Y7R290dS1yZWd1bGFy",
                    "--framer-font-family": '"Gotu", "Gotu Placeholder", sans-serif',
                    "--framer-font-size": "15px",
                    "--framer-line-height": "150%",
                    "--framer-text-alignment": "center",
                    "--framer-text-color": "var(--extracted-r6o4lv, rgb(243, 236, 186))",
                  } as CSSProperties
                }
              >
                {blessing}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Ganesha image ── */}
      <div className="framer-he9sl" data-framer-name="Ganesha ji">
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
            height="296"
            src="/images/tjsmDC8g305SmMs98B3ABqR5QE.png"
            style={{
              display: "block",
              width: "100%",
              height: "100%",
              borderRadius: "inherit",
              cornerShape: "inherit",
              objectPosition: "center",
              objectFit: "cover",
            }}
            width="279"
          />
        </div>
      </div>

      {/* ── Groom family blessings + groom parents ── */}
      <div className="framer-1l7801t-container">
        {isPhone ? (
          // Phone: single variant
          <div
            className="framer-7OI3A framer-1hwr6l framer-v-prys4x"
            data-framer-name="Phone"
            style={{ width: "100%" }}
          >
            <div
              className="framer-1q5qjjn"
              data-framer-component-type="RichTextContainer"
              data-framer-name="With the heavenly blessings of Smt. Sita Devi &amp; Sm. Om Puri"
              style={
                {
                  "--extracted-r6o4lv": "rgb(243, 236, 186)",
                  "--framer-paragraph-spacing": "0px",
                  transform: "none",
                } as CSSProperties
              }
            >
              <p
                className="framer-text"
                style={
                  {
                    "--font-selector": "R0Y7Q29ybW9yYW50IFVwcmlnaHQtcmVndWxhcg==",
                    "--framer-font-family": '"Cormorant Upright", "Cormorant Upright Placeholder", serif',
                    "--framer-font-size": "20px",
                    "--framer-letter-spacing": "-0.03em",
                    "--framer-line-height": "100%",
                    "--framer-text-alignment": "center",
                    "--framer-text-color": "var(--extracted-r6o4lv, rgb(243, 236, 186))",
                  } as CSSProperties
                }
              >
                With the heavenly blessings of{" "}
              </p>
            </div>
            <div
              className="framer-brlbuf"
              data-framer-component-type="RichTextContainer"
              style={
                {
                  "--extracted-r6o4lv": "rgb(243, 236, 186)",
                  "--framer-paragraph-spacing": "0px",
                  transform: "none",
                } as CSSProperties
              }
            >
              <p
                className="framer-text"
                style={
                  {
                    "--font-selector": "R0Y7Q29ybW9yYW50IFVwcmlnaHQtcmVndWxhcg==",
                    "--framer-font-family": '"Cormorant Upright", "Cormorant Upright Placeholder", serif',
                    "--framer-font-size": "20px",
                    "--framer-letter-spacing": "-0.03em",
                    "--framer-line-height": "100%",
                    "--framer-text-alignment": "center",
                    "--framer-text-color": "var(--extracted-r6o4lv, rgb(243, 236, 186))",
                  } as CSSProperties
                }
              >
                {groomFamilyBlessing}
              </p>
            </div>
            <div
              className="framer-plt45e"
              data-framer-component-type="RichTextContainer"
              data-framer-name="and"
              style={
                {
                  "--extracted-r6o4lv": "rgb(243, 236, 186)",
                  "--framer-paragraph-spacing": "0px",
                  transform: "none",
                } as CSSProperties
              }
            >
              <p
                className="framer-text"
                style={
                  {
                    "--font-selector": "R0Y7Q29ybW9yYW50IFVwcmlnaHQtcmVndWxhcg==",
                    "--framer-font-family": '"Cormorant Upright", "Cormorant Upright Placeholder", serif',
                    "--framer-font-size": "20px",
                    "--framer-letter-spacing": "-0.03em",
                    "--framer-line-height": "150%",
                    "--framer-text-alignment": "center",
                    "--framer-text-color": "var(--extracted-r6o4lv, rgb(243, 236, 186))",
                  } as CSSProperties
                }
              >
                ——
              </p>
            </div>
            <div
              className="framer-13rgofk"
              data-framer-component-type="RichTextContainer"
              data-framer-name="Mrs. Lata &amp; Mr. Kishore Kapoor"
              style={
                {
                  "--extracted-r6o4lv": "rgb(243, 236, 186)",
                  "--framer-paragraph-spacing": "0px",
                  transform: "none",
                } as CSSProperties
              }
            >
              <p
                className="framer-text"
                style={
                  {
                    "--font-selector": "R0Y7Q29ybW9yYW50IFVwcmlnaHQtcmVndWxhcg==",
                    "--framer-font-family": '"Cormorant Upright", "Cormorant Upright Placeholder", serif',
                    "--framer-font-size": "20px",
                    "--framer-letter-spacing": "-0.03em",
                    "--framer-line-height": "150%",
                    "--framer-text-alignment": "center",
                    "--framer-text-color": "var(--extracted-r6o4lv, rgb(243, 236, 186))",
                  } as CSSProperties
                }
              >
                {groomParents}
              </p>
            </div>
          </div>
        ) : (
          // Desktop + Tablet: two ssr-variants
          <>
            <div className="ssr-variant hidden-4tov0q">
              <div
                className="framer-7OI3A framer-1hwr6l framer-v-1hwr6l"
                data-framer-name="Desktop"
                style={{ width: "100%" }}
              >
                <div
                  className="framer-1q5qjjn"
                  data-framer-component-type="RichTextContainer"
                  data-framer-name="With the heavenly blessings of Smt. Sita Devi &amp; Sm. Om Puri"
                  style={
                    {
                      "--extracted-r6o4lv": "rgb(243, 236, 186)",
                      "--framer-paragraph-spacing": "0px",
                      transform: "none",
                    } as CSSProperties
                  }
                >
                  <p
                    className="framer-text"
                    style={
                      {
                        "--font-selector": "R0Y7Q29ybW9yYW50IFVwcmlnaHQtcmVndWxhcg==",
                        "--framer-font-family": '"Cormorant Upright", "Cormorant Upright Placeholder", serif',
                        "--framer-font-size": "30px",
                        "--framer-letter-spacing": "-0.03em",
                        "--framer-line-height": "100%",
                        "--framer-text-alignment": "center",
                        "--framer-text-color": "var(--extracted-r6o4lv, rgb(243, 236, 186))",
                      } as CSSProperties
                    }
                  >
                    With the heavenly blessings of{" "}
                  </p>
                </div>
                <div
                  className="framer-brlbuf"
                  data-framer-component-type="RichTextContainer"
                  data-framer-name="With the heavenly blessings of Smt. Sita Devi &amp; Sm. Om Puri"
                  style={
                    {
                      "--extracted-r6o4lv": "rgb(243, 236, 186)",
                      "--framer-paragraph-spacing": "0px",
                      transform: "none",
                    } as CSSProperties
                  }
                >
                  <p
                    className="framer-text"
                    style={
                      {
                        "--font-selector": "R0Y7Q29ybW9yYW50IFVwcmlnaHQtcmVndWxhcg==",
                        "--framer-font-family": '"Cormorant Upright", "Cormorant Upright Placeholder", serif',
                        "--framer-font-size": "30px",
                        "--framer-letter-spacing": "-0.03em",
                        "--framer-line-height": "100%",
                        "--framer-text-alignment": "center",
                        "--framer-text-color": "var(--extracted-r6o4lv, rgb(243, 236, 186))",
                      } as CSSProperties
                    }
                  >
                    {groomFamilyBlessing}
                  </p>
                </div>
                <div
                  className="framer-plt45e"
                  data-framer-component-type="RichTextContainer"
                  data-framer-name="and"
                  style={
                    {
                      "--extracted-r6o4lv": "rgb(243, 236, 186)",
                      "--framer-paragraph-spacing": "0px",
                      transform: "none",
                    } as CSSProperties
                  }
                >
                  <p
                    className="framer-text"
                    style={
                      {
                        "--font-selector": "R0Y7Q29ybW9yYW50IFVwcmlnaHQtcmVndWxhcg==",
                        "--framer-font-family": '"Cormorant Upright", "Cormorant Upright Placeholder", serif',
                        "--framer-font-size": "30px",
                        "--framer-letter-spacing": "-0.03em",
                        "--framer-line-height": "150%",
                        "--framer-text-alignment": "center",
                        "--framer-text-color": "var(--extracted-r6o4lv, rgb(243, 236, 186))",
                      } as CSSProperties
                    }
                  >
                    ——
                  </p>
                </div>
                <div
                  className="framer-13rgofk"
                  data-framer-component-type="RichTextContainer"
                  data-framer-name="Mrs. Lata &amp; Mr. Kishore Kapoor"
                  style={
                    {
                      "--extracted-r6o4lv": "rgb(243, 236, 186)",
                      "--framer-paragraph-spacing": "0px",
                      transform: "none",
                    } as CSSProperties
                  }
                >
                  <p
                    className="framer-text"
                    style={
                      {
                        "--font-selector": "R0Y7Q29ybW9yYW50IFVwcmlnaHQtcmVndWxhcg==",
                        "--framer-font-family": '"Cormorant Upright", "Cormorant Upright Placeholder", serif',
                        "--framer-font-size": "30px",
                        "--framer-letter-spacing": "-0.03em",
                        "--framer-line-height": "150%",
                        "--framer-text-alignment": "center",
                        "--framer-text-color": "var(--extracted-r6o4lv, rgb(243, 236, 186))",
                      } as CSSProperties
                    }
                  >
                    {groomParents}
                  </p>
                </div>
              </div>
            </div>
            <div className="ssr-variant hidden-faqwma">
              <div
                className="framer-7OI3A framer-1hwr6l framer-v-1mkzr2k"
                data-framer-name="Tablet"
                style={{ width: "100%" }}
              >
                <div
                  className="framer-1q5qjjn"
                  data-framer-component-type="RichTextContainer"
                  data-framer-name="With the heavenly blessings of Smt. Sita Devi &amp; Sm. Om Puri"
                  style={
                    {
                      "--extracted-r6o4lv": "rgb(243, 236, 186)",
                      "--framer-paragraph-spacing": "0px",
                      transform: "none",
                    } as CSSProperties
                  }
                >
                  <p
                    className="framer-text"
                    style={
                      {
                        "--font-selector": "R0Y7Q29ybW9yYW50IFVwcmlnaHQtcmVndWxhcg==",
                        "--framer-font-family": '"Cormorant Upright", "Cormorant Upright Placeholder", serif',
                        "--framer-font-size": "30px",
                        "--framer-letter-spacing": "-0.03em",
                        "--framer-line-height": "100%",
                        "--framer-text-alignment": "center",
                        "--framer-text-color": "var(--extracted-r6o4lv, rgb(243, 236, 186))",
                      } as CSSProperties
                    }
                  >
                    With the heavenly blessings of{" "}
                  </p>
                </div>
                <div
                  className="framer-brlbuf"
                  data-framer-component-type="RichTextContainer"
                  data-framer-name="With the heavenly blessings of Smt. Sita Devi &amp; Sm. Om Puri"
                  style={
                    {
                      "--extracted-r6o4lv": "rgb(243, 236, 186)",
                      "--framer-paragraph-spacing": "0px",
                      transform: "none",
                    } as CSSProperties
                  }
                >
                  <p
                    className="framer-text"
                    style={
                      {
                        "--font-selector": "R0Y7Q29ybW9yYW50IFVwcmlnaHQtcmVndWxhcg==",
                        "--framer-font-family": '"Cormorant Upright", "Cormorant Upright Placeholder", serif',
                        "--framer-font-size": "30px",
                        "--framer-letter-spacing": "-0.03em",
                        "--framer-line-height": "100%",
                        "--framer-text-alignment": "center",
                        "--framer-text-color": "var(--extracted-r6o4lv, rgb(243, 236, 186))",
                      } as CSSProperties
                    }
                  >
                    {groomFamilyBlessing}
                  </p>
                </div>
                <div
                  className="framer-plt45e"
                  data-framer-component-type="RichTextContainer"
                  data-framer-name="and"
                  style={
                    {
                      "--extracted-r6o4lv": "rgb(243, 236, 186)",
                      "--framer-paragraph-spacing": "0px",
                      transform: "none",
                    } as CSSProperties
                  }
                >
                  <p
                    className="framer-text"
                    style={
                      {
                        "--font-selector": "R0Y7Q29ybW9yYW50IFVwcmlnaHQtcmVndWxhcg==",
                        "--framer-font-family": '"Cormorant Upright", "Cormorant Upright Placeholder", serif',
                        "--framer-font-size": "30px",
                        "--framer-letter-spacing": "-0.03em",
                        "--framer-line-height": "150%",
                        "--framer-text-alignment": "center",
                        "--framer-text-color": "var(--extracted-r6o4lv, rgb(243, 236, 186))",
                      } as CSSProperties
                    }
                  >
                    ——
                  </p>
                </div>
                <div
                  className="framer-13rgofk"
                  data-framer-component-type="RichTextContainer"
                  data-framer-name="Mrs. Lata &amp; Mr. Kishore Kapoor"
                  style={
                    {
                      "--extracted-r6o4lv": "rgb(243, 236, 186)",
                      "--framer-paragraph-spacing": "0px",
                      transform: "none",
                    } as CSSProperties
                  }
                >
                  <p
                    className="framer-text"
                    style={
                      {
                        "--font-selector": "R0Y7Q29ybW9yYW50IFVwcmlnaHQtcmVndWxhcg==",
                        "--framer-font-family": '"Cormorant Upright", "Cormorant Upright Placeholder", serif',
                        "--framer-font-size": "30px",
                        "--framer-letter-spacing": "-0.03em",
                        "--framer-line-height": "150%",
                        "--framer-text-alignment": "center",
                        "--framer-text-color": "var(--extracted-r6o4lv, rgb(243, 236, 186))",
                      } as CSSProperties
                    }
                  >
                    {groomParents}
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* ── "INVITE" large text ── */}
      <div className="framer-1fbxd0b" data-framer-name="Middle text">
        <div
          className="framer-fupxb5"
          data-framer-component-type="RichTextContainer"
          data-framer-name="INVITE"
          style={{ transform: "none" }}
        >
          <p
            className="framer-text"
            style={
              {
                "--font-selector": "R0Y7Q29ybW9yYW50IEluZmFudC1yZWd1bGFy",
                "--framer-font-family": '"Cormorant Infant", "Cormorant Infant Placeholder", serif',
                "--framer-font-size": isPhone ? "80px" : "100px",
                "--framer-line-height": isPhone ? "120%" : "70%",
                "--framer-text-color": "rgb(243, 236, 186)",
              } as CSSProperties
            }
          >
            INVITE
          </p>
        </div>
      </div>

      {/* ── Invite text paragraph ── */}
      <div
        className="framer-11kvrnh"
        data-framer-component-type="RichTextContainer"
        data-framer-name="You to join us in the wedding celebrations of"
        style={{ transform: "none" }}
      >
        <p
          className="framer-text"
          style={
            {
              "--font-selector": "R0Y7Q29ybW9yYW50IFVwcmlnaHQtcmVndWxhcg==",
              "--framer-font-family": '"Cormorant Upright", "Cormorant Upright Placeholder", serif',
              "--framer-font-size": isPhone ? "20px" : "30px",
              "--framer-letter-spacing": "-0.05em",
              "--framer-line-height": "100%",
              "--framer-text-alignment": "center",
              "--framer-text-color": "rgb(243, 236, 186)",
            } as CSSProperties
          }
        >
          {inviteText}
        </p>
      </div>

      {/* ── Groom & Bride names (large, centered) ── */}
      <div className="framer-2pqxm4-container">
        {isPhone ? (
          // Phone: single variant
          <div
            className="framer-MEp7n framer-1p3qhwc framer-v-1beffmi"
            data-framer-name="Phone"
            style={{ width: "100%" }}
          >
            <div
              className="framer-11ag0sw"
              data-framer-component-type="RichTextContainer"
              data-framer-name="Aaditya"
              style={
                {
                  "--extracted-r6o4lv": "rgb(243, 236, 186)",
                  "--framer-paragraph-spacing": "0px",
                  transform: "none",
                } as CSSProperties
              }
            >
              <p
                className="framer-text"
                style={
                  {
                    "--font-selector": "R0Y7Q29ybW9yYW50IFVwcmlnaHQtcmVndWxhcg==",
                    "--framer-font-family": '"Cormorant Upright", "Cormorant Upright Placeholder", serif',
                    "--framer-font-size": "70px",
                    "--framer-line-height": "190.1%",
                    "--framer-text-alignment": "center",
                    "--framer-text-color": "var(--extracted-r6o4lv, rgb(243, 236, 186))",
                  } as CSSProperties
                }
              >
                {groomName}
              </p>
            </div>
            <div
              className="framer-rtadh1"
              data-framer-component-type="RichTextContainer"
              data-framer-name="&amp;"
              style={
                {
                  "--extracted-r6o4lv": "rgb(243, 236, 186)",
                  "--framer-paragraph-spacing": "0px",
                  transform: "none",
                } as CSSProperties
              }
            >
              <p
                className="framer-text"
                style={
                  {
                    "--font-selector": "R0Y7Q29ybW9yYW50IFVwcmlnaHQtcmVndWxhcg==",
                    "--framer-font-family": '"Cormorant Upright", "Cormorant Upright Placeholder", serif',
                    "--framer-font-size": "70px",
                    "--framer-line-height": "110%",
                    "--framer-text-color": "var(--extracted-r6o4lv, rgb(243, 236, 186))",
                  } as CSSProperties
                }
              >
                &amp;
              </p>
            </div>
            <div
              className="framer-13k4cyv"
              data-framer-component-type="RichTextContainer"
              data-framer-name="Veera"
              style={
                {
                  "--extracted-r6o4lv": "rgb(243, 236, 186)",
                  "--framer-paragraph-spacing": "0px",
                  transform: "none",
                } as CSSProperties
              }
            >
              <p
                className="framer-text"
                style={
                  {
                    "--font-selector": "R0Y7Q29ybW9yYW50LXJlZ3VsYXI=",
                    "--framer-font-family": '"Cormorant", "Cormorant Placeholder", serif',
                    "--framer-font-size": "70px",
                    "--framer-line-height": "60.1%",
                    "--framer-text-alignment": "center",
                    "--framer-text-color": "var(--extracted-r6o4lv, rgb(243, 236, 186))",
                  } as CSSProperties
                }
              >
                {brideName}
              </p>
            </div>
          </div>
        ) : (
          // Desktop + Tablet: two ssr-variants
          <>
            <div className="ssr-variant hidden-4tov0q">
              <div
                className="framer-MEp7n framer-1p3qhwc framer-v-1p3qhwc"
                data-framer-name="Desktop"
                style={{ width: "100%" }}
              >
                <div
                  className="framer-11ag0sw"
                  data-framer-component-type="RichTextContainer"
                  data-framer-name="Aaditya"
                  style={
                    {
                      "--extracted-r6o4lv": "rgb(243, 236, 186)",
                      "--framer-paragraph-spacing": "0px",
                      transform: "none",
                    } as CSSProperties
                  }
                >
                  <p
                    className="framer-text"
                    style={
                      {
                        "--font-selector": "R0Y7Q29ybW9yYW50IFVwcmlnaHQtcmVndWxhcg==",
                        "--framer-font-family": '"Cormorant Upright", "Cormorant Upright Placeholder", serif',
                        "--framer-font-size": "150px",
                        "--framer-line-height": "190.1%",
                        "--framer-text-alignment": "center",
                        "--framer-text-color": "var(--extracted-r6o4lv, rgb(243, 236, 186))",
                      } as CSSProperties
                    }
                  >
                    {groomName}
                  </p>
                </div>
                <div
                  className="framer-rtadh1"
                  data-framer-component-type="RichTextContainer"
                  data-framer-name="&amp;"
                  style={
                    {
                      "--extracted-r6o4lv": "rgb(243, 236, 186)",
                      "--framer-paragraph-spacing": "0px",
                      transform: "none",
                    } as CSSProperties
                  }
                >
                  <p
                    className="framer-text"
                    style={
                      {
                        "--font-selector": "R0Y7Q29ybW9yYW50IFVwcmlnaHQtcmVndWxhcg==",
                        "--framer-font-family": '"Cormorant Upright", "Cormorant Upright Placeholder", serif',
                        "--framer-font-size": "156px",
                        "--framer-line-height": "110%",
                        "--framer-text-color": "var(--extracted-r6o4lv, rgb(243, 236, 186))",
                      } as CSSProperties
                    }
                  >
                    &amp;
                  </p>
                </div>
                <div
                  className="framer-13k4cyv"
                  data-framer-component-type="RichTextContainer"
                  data-framer-name="Veera"
                  style={
                    {
                      "--extracted-r6o4lv": "rgb(243, 236, 186)",
                      "--framer-paragraph-spacing": "0px",
                      transform: "none",
                    } as CSSProperties
                  }
                >
                  <p
                    className="framer-text"
                    style={
                      {
                        "--font-selector": "R0Y7Q29ybW9yYW50LXJlZ3VsYXI=",
                        "--framer-font-family": '"Cormorant", "Cormorant Placeholder", serif',
                        "--framer-font-size": "150px",
                        "--framer-line-height": "60.1%",
                        "--framer-text-alignment": "center",
                        "--framer-text-color": "var(--extracted-r6o4lv, rgb(243, 236, 186))",
                      } as CSSProperties
                    }
                  >
                    {brideName}
                  </p>
                </div>
              </div>
            </div>
            <div className="ssr-variant hidden-faqwma">
              <div
                className="framer-MEp7n framer-1p3qhwc framer-v-u1swbt"
                data-framer-name="Tablet"
                style={{ width: "100%" }}
              >
                <div
                  className="framer-11ag0sw"
                  data-framer-component-type="RichTextContainer"
                  data-framer-name="Aaditya"
                  style={
                    {
                      "--extracted-r6o4lv": "rgb(243, 236, 186)",
                      "--framer-paragraph-spacing": "0px",
                      transform: "none",
                    } as CSSProperties
                  }
                >
                  <p
                    className="framer-text"
                    style={
                      {
                        "--font-selector": "R0Y7Q29ybW9yYW50IFVwcmlnaHQtcmVndWxhcg==",
                        "--framer-font-family": '"Cormorant Upright", "Cormorant Upright Placeholder", serif',
                        "--framer-font-size": "150px",
                        "--framer-line-height": "190.1%",
                        "--framer-text-alignment": "center",
                        "--framer-text-color": "var(--extracted-r6o4lv, rgb(243, 236, 186))",
                      } as CSSProperties
                    }
                  >
                    {groomName}
                  </p>
                </div>
                <div
                  className="framer-rtadh1"
                  data-framer-component-type="RichTextContainer"
                  data-framer-name="&amp;"
                  style={
                    {
                      "--extracted-r6o4lv": "rgb(243, 236, 186)",
                      "--framer-paragraph-spacing": "0px",
                      transform: "none",
                    } as CSSProperties
                  }
                >
                  <p
                    className="framer-text"
                    style={
                      {
                        "--font-selector": "R0Y7Q29ybW9yYW50IFVwcmlnaHQtcmVndWxhcg==",
                        "--framer-font-family": '"Cormorant Upright", "Cormorant Upright Placeholder", serif',
                        "--framer-font-size": "156px",
                        "--framer-line-height": "110%",
                        "--framer-text-color": "var(--extracted-r6o4lv, rgb(243, 236, 186))",
                      } as CSSProperties
                    }
                  >
                    &amp;
                  </p>
                </div>
                <div
                  className="framer-13k4cyv"
                  data-framer-component-type="RichTextContainer"
                  data-framer-name="Veera"
                  style={
                    {
                      "--extracted-r6o4lv": "rgb(243, 236, 186)",
                      "--framer-paragraph-spacing": "0px",
                      transform: "none",
                    } as CSSProperties
                  }
                >
                  <p
                    className="framer-text"
                    style={
                      {
                        "--font-selector": "R0Y7Q29ybW9yYW50LXJlZ3VsYXI=",
                        "--framer-font-family": '"Cormorant", "Cormorant Placeholder", serif',
                        "--framer-font-size": "150px",
                        "--framer-line-height": "60.1%",
                        "--framer-text-alignment": "center",
                        "--framer-text-color": "var(--extracted-r6o4lv, rgb(243, 236, 186))",
                      } as CSSProperties
                    }
                  >
                    {brideName}
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* ── Bride parents ── */}
      <div className="framer-19cf4rv-container">
        <div
          className={`framer-LmNe4 framer-yerj29 ${isPhone ? "framer-v-1g85f57" : "framer-v-yerj29"}`}
          data-framer-name={isPhone ? "Phone" : "Desktop"}
          style={{ width: "100%" }}
        >
          <div className="framer-f11cs3">
            <div
              className="framer-fsyar"
              data-framer-component-type="RichTextContainer"
              data-framer-name="You to join us in the wedding celebrations of"
              style={
                {
                  "--extracted-r6o4lv": "rgb(243, 236, 186)",
                  "--framer-paragraph-spacing": "0px",
                  transform: "none",
                } as CSSProperties
              }
            >
              <p
                className="framer-text"
                style={
                  {
                    "--font-selector": "R0Y7Q29ybW9yYW50IFVwcmlnaHQtcmVndWxhcg==",
                    "--framer-font-family": '"Cormorant Upright", "Cormorant Upright Placeholder", serif',
                    "--framer-font-size": isPhone ? "20px" : "30px",
                    "--framer-letter-spacing": "-0.05em",
                    "--framer-line-height": "100%",
                    "--framer-text-alignment": "center",
                    "--framer-text-color": "var(--extracted-r6o4lv, rgb(243, 236, 186))",
                  } as CSSProperties
                }
              >
                Daughter of
              </p>
            </div>
            <div
              className="framer-10pnu1m"
              data-framer-component-type="RichTextContainer"
              data-framer-name="You to join us in the wedding celebrations of"
              style={
                {
                  "--extracted-r6o4lv": "rgb(243, 236, 186)",
                  "--framer-paragraph-spacing": "0px",
                  transform: "none",
                } as CSSProperties
              }
            >
              <p
                className="framer-text"
                style={
                  {
                    "--font-selector": "R0Y7Q29ybW9yYW50IFVwcmlnaHQtcmVndWxhcg==",
                    "--framer-font-family": '"Cormorant Upright", "Cormorant Upright Placeholder", serif',
                    "--framer-font-size": isPhone ? "20px" : "30px",
                    "--framer-letter-spacing": "-0.05em",
                    "--framer-line-height": "100%",
                    "--framer-text-alignment": "center",
                    "--framer-text-color": "var(--extracted-r6o4lv, rgb(243, 236, 186))",
                  } as CSSProperties
                }
              >
                {brideParents}
              </p>
            </div>
          </div>
          <div
            className="framer-12rhqe6"
            data-framer-component-type="RichTextContainer"
            data-framer-name="You to join us in the wedding celebrations of"
            style={
              {
                "--extracted-r6o4lv": "rgb(243, 236, 186)",
                "--framer-paragraph-spacing": "0px",
                transform: "none",
              } as CSSProperties
            }
          >
            <p
              className="framer-text"
              style={
                {
                  "--font-selector": "R0Y7Q29ybW9yYW50IFVwcmlnaHQtcmVndWxhcg==",
                  "--framer-font-family": '"Cormorant Upright", "Cormorant Upright Placeholder", serif',
                  "--framer-font-size": isPhone ? "20px" : "30px",
                  "--framer-letter-spacing": "-0.05em",
                  "--framer-line-height": "100%",
                  "--framer-text-alignment": "center",
                  "--framer-text-color": "var(--extracted-r6o4lv, rgb(243, 236, 186))",
                } as CSSProperties
              }
            >
              On the following events
            </p>
          </div>
        </div>
      </div>

    </div>
    </div>
  );
}
