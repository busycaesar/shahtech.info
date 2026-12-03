const README_URL =
  "https://raw.githubusercontent.com/busycaesar/busycaesar/Master/README.md";

const ISSUERS = [
  { match: /claude|anthropic/i, name: "Anthropic", domain: "claude.com" },
  { match: /databricks/i, name: "Databricks", domain: "databricks.com" },
  { match: /google/i, name: "Google Cloud", domain: "cloud.google.com" },
  { match: /microsoft|azure/i, name: "Microsoft", domain: "microsoft.com" },
  { match: /aws/i, name: "Amazon Web Services", domain: "aws.amazon.com" },
];

const findIssuer = (certificateName) => {
  const issuer = ISSUERS.find(({ match }) => match.test(certificateName));
  return issuer ? { name: issuer.name, domain: issuer.domain } : null;
};

// The ASCII-art name inside the README's <pre> block, without the blank lines around it.
const parseNameArt = (readme) => {
  const art = readme.match(/<pre>\n?([\s\S]*?)<\/pre>/)?.[1].replace(/^\n+|\s+$/g, "");
  if (!art) {
    throw new Error(`No ASCII-art name found in a <pre> block in ${README_URL}`);
  }
  return art;
};

// A README link may leave out "https://", e.g. "(dev.to)", so one is added.
const toAbsoluteUrl = (url) => (/^[a-z]+:/i.test(url) ? url : `https://${url}`);

const MARKDOWN_LINK = /\[([^\]]+)\]\(([^)\s]+)\)/g;

// The tagline is the first paragraph after the ASCII-art name block.
// Returns its parts in order: plain text as { text }, links as { text, url }.
const parseTagline = (readme) => {
  const afterArt = readme.split("</pre>")[1] ?? "";
  const line = afterArt.trim().split(/\n\s*\n/)[0].replace(/\s+/g, " ").trim();
  if (!line || /^[[!<#]/.test(line)) {
    throw new Error(`No tagline paragraph found right after the </pre> block in ${README_URL}`);
  }

  const parts = [];
  let textStart = 0;
  for (const match of line.matchAll(MARKDOWN_LINK)) {
    parts.push({ text: line.slice(textStart, match.index) });
    parts.push({ text: match[1], url: toAbsoluteUrl(match[2]) });
    textStart = match.index + match[0].length;
  }
  parts.push({ text: line.slice(textStart) });
  return parts.filter((part) => part.text);
};

// The bio is the paragraph right above the first "---" divider, below the badges.
const parseBio = (readme) => {
  const intro = readme.split(/\n---\s*\n/)[0];
  const bio = intro.trim().split(/\n\s*\n/).pop().replace(/\s+/g, " ").trim();
  if (!bio || /^[[!<#]/.test(bio)) {
    throw new Error(`No bio paragraph found above the first "---" in ${README_URL}`);
  }
  return bio;
};

const parseCertificates = (readme) => {
  const section = readme.match(/##\s*Certificates\s*\n([\s\S]*?)(?:\n---|\n##\s)/);
  if (!section) {
    throw new Error(`No "## Certificates" section found in ${README_URL}`);
  }

  const entries = [...section[1].matchAll(/^\s*-\s*\[(.+?)\]\((\S+?)\)/gm)];
  if (entries.length === 0) {
    throw new Error(`No certificates listed in ${README_URL}`);
  }

  return entries.map(([, name, verifyUrl]) => ({
    name: name.trim(),
    verifyUrl,
    issuer: findIssuer(name),
  }));
};

// One request for everything the site reads from the GitHub profile README.
export const getProfile = async () => {
  const response = await fetch(README_URL);
  if (!response.ok) {
    throw new Error(`README ${README_URL} returned ${response.status}`);
  }

  const readme = await response.text();
  return {
    nameArt: parseNameArt(readme),
    tagline: parseTagline(readme),
    bio: parseBio(readme),
    certificates: parseCertificates(readme),
  };
};
