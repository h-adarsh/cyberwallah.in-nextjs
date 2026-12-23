export const CONSOLIDATED_DICTIONARY_REDIRECTS: Record<string, string> = {
  mtu: "/learn/mtu-mss-and-pmtud",
  "dpdp-act": "/standards/dpdp-act",
  "soc-2": "/standards/soc-2",
  "tcp-3-way-handshake": "/learn/tcp-three-way-handshake",
  "quic-http3": "/learn/quic-protocol-and-http3",
  "iso-27001": "/standards/iso-27001",
  "owasp-asvs": "/standards/owasp-web-asvs",
};

export function isRedirectedDictionarySlug(slug: string): boolean {
  return Object.prototype.hasOwnProperty.call(
    CONSOLIDATED_DICTIONARY_REDIRECTS,
    slug,
  );
}

export function getDictionaryTermHref(slug: string): string {
  return CONSOLIDATED_DICTIONARY_REDIRECTS[slug] ?? `/dictionary/${slug}`;
}
