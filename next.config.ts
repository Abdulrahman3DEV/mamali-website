import type { NextConfig } from 'next';
import { PHASE_DEVELOPMENT_SERVER } from 'next/constants';

export default function config(phase: string): NextConfig {
  const development = phase === PHASE_DEVELOPMENT_SERVER;
  return {
    distDir: development ? '.next-dev' : '.next',
    ...(development ? {} : { output: 'export' as const }),
    outputFileTracingRoot: __dirname,
    trailingSlash: true,
    images: { unoptimized: true },
  };
}
