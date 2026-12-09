import { Router } from 'express'
import { z } from 'zod'
import { limit } from '../rateLimit.js'

const pronunciation = z.object({ sound: z.object({ audio: z.string() }).optional() })
const entry = z.object({
  hwi: z.object({ hw: z.string(), prs: z.array(pronunciation).optional() }),
  ins: z.array(z.object({ if: z.string(), prs: z.array(pronunciation).optional() })).optional(),
})

function pronunciationUrl(payload: unknown, word: string): string | undefined {
  if (!Array.isArray(payload)) return

  for (const item of payload) {
    const parsed = entry.safeParse(item)
    if (!parsed.success) continue // Misses return spelling suggestions as strings.

    const { hwi, ins = [] } = parsed.data
    const forms = [{ if: hwi.hw, prs: hwi.prs }, ...ins]
    for (const form of forms) {
      // A stem lookup can return a different headword. Only play audio for the requested form.
      if (form.if.replaceAll('*', '').toLowerCase() !== word) continue
      for (const { sound } of form.prs ?? []) {
        const file = sound?.audio
        if (!file || !/^[a-z0-9_'-]+$/i.test(file)) continue
        const folder = /^(bix|gg|[a-z])/i.exec(file)?.[0] ?? 'number'
        return `https://media.merriam-webster.com/audio/prons/en/us/mp3/${folder}/${file}.mp3`
      }
    }
  }
}

export function pronunciationRoutes(apiKey: string) {
  const router = Router()

  router.get('/pronunciation', limit(60_000, 60), async (req, res) => {
    res.set('Cache-Control', 'no-store')
    const word = typeof req.query.word === 'string' ? req.query.word.trim().toLowerCase() : ''
    if (!/[a-z]/.test(word) || word.length > 120) return res.sendStatus(400)

    const endpoint = new URL(
      `https://www.dictionaryapi.com/api/v3/references/learners/json/${encodeURIComponent(word)}`,
    )
    endpoint.searchParams.set('key', apiKey)

    try {
      const response = await fetch(endpoint, { signal: AbortSignal.timeout(2000) })
      if (!response.ok) return res.sendStatus(502)
      const url = pronunciationUrl(await response.json(), word)
      if (!url) return res.sendStatus(404)
      return res.redirect(url)
    } catch {
      return res.sendStatus(502)
    }
  })

  return router
}
