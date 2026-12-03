import LogoShowcaseSection, {
  type LogoShowcaseItem,
} from "./LogoShowcaseSection";

const PARTNER_NETWORK_ITEMS: readonly LogoShowcaseItem[] = [
  {
    name: "OpenAI",
    src: "/openai_logo.svg",
    alt: "OpenAI Partner Network",
    width: 120,
    height: 120,
  },
];

/** Homepage section highlighting partner networks Origin AI has been accepted into. */
export default function PartnerNetworks() {
  return (
    <LogoShowcaseSection
      heading="Partner Networks"
      items={PARTNER_NETWORK_ITEMS}
      className="mt-20 sm:mt-28 md:mt-36"
    />
  );
}
