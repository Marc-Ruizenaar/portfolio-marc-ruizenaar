import path from 'path';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Avoid picking up a parent lockfile (e.g. ~/) as the tracing root.
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
