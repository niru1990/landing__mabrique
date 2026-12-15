
const BASE_PATH =
  process.env.GITHUB_PAGES === "true"
    ? "/landing__mabrique"
    : "";

export function publicPath(path: string): string {
  return `${BASE_PATH}${path.startsWith("/") ? path : `/${path}`}`;
}
