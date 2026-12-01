import React from "react";
import eec from "../assets/product-logos/eec.webp";
import retailLight from "../assets/product-logos/eretailms-light.webp";
import retailDark from "../assets/product-logos/eretailms-dark.webp";
import fnbLight from "../assets/product-logos/efnbmms-light.webp";
import fnbDark from "../assets/product-logos/efnbmms-dark.webp";
import sportLight from "../assets/product-logos/esportm-light.webp";
import sportDark from "../assets/product-logos/esportm-dark.webp";
import "./ProductLogo.css";

// "light" is the artwork for light backgrounds, "dark" for dark ones.
// The EEC yellow is the same on both and gets a white backing on the light theme.
const LOGOS = {
  "electronic-educare": { light: eec, dark: eec, name: "EEC", width: 410, height: 209, chip: true },
  "retail-management-system": { light: retailLight, dark: retailDark, name: "eRetailms", width: 720, height: 221 },
  "food-and-beverage-management-system": { light: fnbLight, dark: fnbDark, name: "eFnbmms", width: 720, height: 223 },
  esportm: { light: sportLight, dark: sportDark, name: "eSportm", width: 720, height: 235 },
};

// theme: "dark" on always-dark surfaces, "auto" to follow the site theme.
export default function ProductLogo({ slug, theme = "auto" }) {
  const logo = LOGOS[slug];
  const image = (variant) => (
    <img className={`product-logo-${variant}`} src={logo[variant]} alt={logo.name} width={logo.width} height={logo.height} />
  );
  return (
    <span className={`product-logo product-logo-theme-${theme}${logo.chip ? " product-logo-chip" : ""}`}>
      {theme === "auto" ? image("light") : null}
      {image("dark")}
    </span>
  );
}
