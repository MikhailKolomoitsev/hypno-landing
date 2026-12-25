import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin();

const nextConfig: NextConfig = {
  // CSS ships inside the HTML: one less render-blocking round trip on first visit
  experimental: { inlineCss: true },
};

export default withNextIntl(nextConfig);
