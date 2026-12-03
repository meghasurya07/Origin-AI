import LogoShowcaseSection, {
  type LogoShowcaseItem,
} from "./LogoShowcaseSection";

const SUPPORTED_BY_ITEMS: readonly LogoShowcaseItem[] = [
  {
    name: "Sarvam AI",
    src: "/sarvam_logo.svg",
    alt: "Sarvam AI",
    width: 120,
    height: 120,
  },
];

/** Homepage section highlighting startup ecosystem supporters. */
export default function SupportedBy() {
  return (
    <LogoShowcaseSection
      heading="Supported by"
      items={SUPPORTED_BY_ITEMS}
      className="mt-28 sm:mt-40 md:mt-52"
    />
  );
}
