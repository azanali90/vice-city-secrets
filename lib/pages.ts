import { SITE } from "./site";
const UNOFF = "Vice City Secrets is an unofficial fan website. It is not affiliated with, endorsed by, or sponsored by Rockstar Games or Take-Two Interactive Software. Grand Theft Auto, GTA, and Vice City are trademarks of their respective owners, used here only to identify the subject of our commentary.";
export const PAGES: Record<string, { title: string; description: string; body: { h?: string; p: string }[] }> = {
  about: { title: "About Us", description: "About Vice City Secrets, an independent fan publication covering GTA 6.", body: [
    { p: UNOFF },
    { h: "Our mission", p: "We write guides, explainers and discussion pieces about GTA 6 for curious fans. We try to separate what Rockstar has officially shown from rumours and fan theories, and we label each clearly." },
    { h: "Our standards", p: "We do not publish leaked confidential material, use pirated game files, or present speculation as fact. If we get something wrong, tell us and we will correct it." },
  ] },
  contact: { title: "Contact Us", description: "Contact the Vice City Secrets team for corrections, tips and business enquiries.", body: [
    { p: `For corrections, article suggestions or general enquiries, email us at ${SITE.email}.` },
    { h: "Corrections", p: "If you spot an inaccurate claim, include the article URL and a link to an official source. We review every report." },
    { h: "Leaks", p: "Please do not send leaked or confidential material. We will not publish it." },
  ] },
  "privacy-policy": { title: "Privacy Policy", description: "How Vice City Secrets handles visitor data and privacy.", body: [
    { p: "This site is built to collect as little data as possible. Out of the box it has no accounts, no database and no tracking cookies of its own." },
    { h: "Information we collect", p: "If you email us, we receive your email address and message. The newsletter form is a design placeholder and does not store data until a provider is connected; this policy should be updated if you add one." },
    { h: "Third parties", p: "If analytics or advertising is added, those services may use cookies. Update this policy and add any required consent notice before enabling them. Share links lead to third-party sites with their own policies." },
    { h: "Your rights", p: "Depending on where you live you may request access to or deletion of data we hold about you by contacting us." },
  ] },
  disclaimer: { title: "Disclaimer", description: "Unofficial fan site disclaimer for Vice City Secrets.", body: [
    { p: UNOFF },
    { h: "Accuracy", p: "We label content as Confirmed (shown in official Rockstar material), Rumour, Fan Theory or Tips. Game details can change before and after release, so always verify with official sources." },
    { h: "No guarantees", p: "Content is provided for entertainment and information. We make no warranty of completeness or accuracy." },
  ] },
  terms: { title: "Terms of Use", description: "Terms of use for Vice City Secrets.", body: [
    { p: "By using this website you agree to these terms." },
    { h: "Use of content", p: "Our original text may be quoted briefly with a link back. Do not republish whole articles without permission." },
    { h: "Trademarks", p: UNOFF },
    { h: "Changes", p: "We may update the site and these terms at any time." },
  ] },
};
