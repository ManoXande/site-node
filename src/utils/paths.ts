const basePath = import.meta.env.BASE_URL.endsWith("/")
  ? import.meta.env.BASE_URL
  : `${import.meta.env.BASE_URL}/`;

const PROTOCOL_PATTERN = /^[a-zA-Z][a-zA-Z\d+\-.]*:/;

export function withBase(path: string) {
  if (!path) {
    return basePath;
  }

  if (path.startsWith("#") || path.startsWith("//") || PROTOCOL_PATTERN.test(path)) {
    return path;
  }

  if (basePath !== "/" && path.startsWith(basePath)) {
    return path;
  }

  const normalizedPath = path.replace(/^\/+/, "");
  return normalizedPath ? `${basePath}${normalizedPath}` : basePath;
}
