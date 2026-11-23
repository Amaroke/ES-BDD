import { cpSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import sirv from 'sirv'
import { defineConfig, loadEnv, type Plugin, type ResolvedConfig } from 'vite'

function demoVideos(dir: string | undefined): Plugin {
  let config: ResolvedConfig
  const enabled = () => !!dir && existsSync(dir)
  return {
    name: 'demo-videos',
    configResolved(resolved) {
      config = resolved
      if (!enabled())
        config.logger.warn(`[demo-videos] VIDEOS_DIR introuvable : ${dir ?? '(non défini)'}`)
    },
    configureServer(server) {
      if (enabled())
        server.middlewares.use('/videos', sirv(dir!, { dev: true }))
    },
    closeBundle() {
      if (enabled() && config.command === 'build')
        cpSync(dir!, resolve(config.build.outDir, 'videos'), { recursive: true })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [demoVideos(env.VIDEOS_DIR)],
  }
})
