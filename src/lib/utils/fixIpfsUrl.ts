export function fixIpfsUrl(url?: string): string {
  if (!url) return "";

  // detect the common error (ipfs + CID concatenated)
  const pattern = /(https?:\/\/[^/]+\/ipfs)([a-zA-Z0-9]+)/;

  if (pattern.test(url)) {
    return url.replace(pattern, "$1/$2");
  }

  // return unchanged if it's already correct or not IPFS
  return url;
}
