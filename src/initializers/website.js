const SITE = getSiteKind();
const USER_LANGUAGE = getUserLanguage();
const USER_LANGUAGE_SHORT = USER_LANGUAGE.substring(0, 2);

function getSiteKind() {
  const hostname = location.hostname.replace(/^www\./, "");

  if (hostname.includes("youtube.com")) return "youtube";
  if (hostname.includes("reddit.com")) return "reddit";

  return "other";
}

function getUserLanguage() {
  return navigator.language;
}