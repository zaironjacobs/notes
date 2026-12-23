import type { NextConfig } from 'next'

const allowedDevOrigins = (process.env.ALLOWED_DEV_ORIGINS || '').split(',').filter((item) => item !== '')

const nextConfig: NextConfig = {
    /* config options here */
    cacheComponents: false,
    partialPrefetching: false,
    compiler: { styledComponents: true },
    agentRules: false,
    allowedDevOrigins: allowedDevOrigins,
}

export default nextConfig
