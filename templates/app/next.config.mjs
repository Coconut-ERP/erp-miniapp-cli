import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(fileURLToPath(import.meta.url));

const nextConfig = {
  transpilePackages: ["@erp/miniapp-ui"],
  // One erp-sdk copy for every server layer: two bundled copies break `instanceof ErpApiError`,
  // so expired initData answers 500 instead of 401 and the client never refreshes it.
  serverExternalPackages: ["erp-sdk"],
  outputFileTracingRoot: root,
};

export default nextConfig;
