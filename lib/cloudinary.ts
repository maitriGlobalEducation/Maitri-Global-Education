export function getOptimizedCloudinaryUrl(
  url: string | null | undefined,
  width: number,
): string {
  if (!url || !url.includes("/upload/")) {
    return url ?? "";
  }

  return url.replace("/upload/", `/upload/f_auto,q_auto,w_${width}/`);
}
