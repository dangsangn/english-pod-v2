import { Router } from 'express'
import { z } from 'zod'
import { limit } from '../rateLimit.js'

const pronunciation = z.object({ sound: z.object({ audio: z.string() }).optional() })
const pronunciations = z.array(pronunciation).optional()
const variants = z.array(z.object({ va: z.string(), prs: pronunciations })).optional()
const entry = z.object({
  hwi: z.object({ hw: z.string(), prs: pronunciations }),
  ins: z.array(z.object({ if: z.string(), prs: pronunciations })).optional(),
  vrs: variants,
  dros: z.array(z.object({ drp: z.string(), prs: pronunciations, vrs: variants })).optional(),
  uros: z.array(z.object({ ure: z.string(), prs: pronunciations, vrs: variants })).optional(),
})

function normalizeLookup(text: string) {
  return text.replaceAll('’', "'").trim().toLowerCase().replace(/\s+/g, ' ')
}

function pronunciationUrl(payload: unknown, word: string): string | undefined {
  if (!Array.isArray(payload)) return

  for (const item of payload) {
    const parsed = entry.safeParse(item)
    if (!parsed.success) continue // Misses return spelling suggestions as strings.

    const { hwi, ins = [], vrs = [], dros = [], uros = [] } = parsed.data
    const forms = [
      { text: hwi.hw, prs: hwi.prs },
      ...ins.map(({ if: text, prs }) => ({ text, prs })),
      ...vrs.map(({ va, prs }) => ({ text: va, prs })),
      ...dros.flatMap(({ drp, prs, vrs = [] }) => [
        { text: drp, prs },
        ...vrs.map(({ va, prs }) => ({ text: va, prs })),
      ]),
      ...uros.flatMap(({ ure, prs, vrs = [] }) => [
        { text: ure, prs },
        ...vrs.map(({ va, prs }) => ({ text: va, prs })),
      ]),
    ]
    for (const form of forms) {
      // Only play recordings whose label matches the entire requested term.
      if (normalizeLookup(form.text.replaceAll('*', '')) !== word) continue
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
    const word = typeof req.query.word === 'string' ? normalizeLookup(req.query.word) : ''
    if (!/[a-z]/.test(word) || word.length > 120) return res.sendStatus(400)

    const firstWord = word.split(' ', 1)[0]
    // A phrasal verb may only appear under the first word in the dictionary.
    const terms = firstWord === word ? [word] : [word, firstWord]
    const signal = AbortSignal.timeout(2000)
    try {
      for (const term of terms) {
        const endpoint = new URL(
          `https://www.dictionaryapi.com/api/v3/references/learners/json/${encodeURIComponent(term)}`,
        )
        endpoint.searchParams.set('key', apiKey)

        const response = await fetch(endpoint, { signal })
        if (!response.ok) return res.sendStatus(502)
        const url = pronunciationUrl(await response.json(), word)
        if (url) return res.redirect(url)
      }
      return res.sendStatus(404)
    } catch {
      return res.sendStatus(502)
    }
  })

  return router
}
