import type { ParserPreset, UserConfig } from '@commitlint/types'
import createPreset from 'conventional-changelog-conventionalcommits'

const typePrompt = {
  build: { emoji: '🛠️ ' },
  chore: { emoji: '♻️ ' },
  ci: { emoji: '⚙️ ' },
  docs: { emoji: '📚 ' },
  feat: { emoji: '✨ ' },
  fix: { emoji: '🐛 ' },
  perf: { emoji: '🚀 ' },
  refactor: { emoji: '🔨 ' },
  revert: { emoji: '🗑️ ' },
  style: { emoji: '💄 ' },
  test: { emoji: '🚨 ' },
} as const

async function createEmojiParser(): Promise<ParserPreset> {
  const emojiRegexPart = Object.values(typePrompt)
    .map(value => value.emoji.trim())
    .join('|')

  const parserOpts = {
    breakingHeaderPattern: new RegExp(`^(?:${emojiRegexPart})\\s+(\\w*)(?:\\((.*)\\))?!:\\s+(.*)$`),
    headerPattern: new RegExp(`^(?:${emojiRegexPart})\\s+(\\w*)(?:\\((.*)\\))?!?:\\s+(.*)$`),
  }

  const emojiParser = Object.assign({}, await createPreset(), {
    conventionalChangelog: { parserOpts },
    parserOpts,
    recommendedBumpOpts: { parserOpts },
  })

  return emojiParser
}

const emojiParser = await createEmojiParser()

export default {
  extends: ['@commitlint/config-conventional'],
  parserPreset: emojiParser,
  prompt: {
    questions: {
      type: {
        enum: typePrompt,
        emojiInHeader: true,
      },
    },
  },
} satisfies UserConfig
