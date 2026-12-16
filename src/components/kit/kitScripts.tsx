'use client'

import { useEffect } from 'react'

const files = ['system.js', 'motion/motion.js', 'layout/layout.js', 'diagrams/mount.js']

export default function KitScripts() {
    useEffect(() => {
        for (const file of files) {
            const script = document.createElement('script')
            script.type = 'module'
            script.src = `/assets/${file}`
            script.async = false
            document.body.appendChild(script)
        }
    }, [])

    return null
}
