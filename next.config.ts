import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
    output: 'export',
    env: {
        version: process.env.npm_package_version,
    },
}

export default nextConfig
