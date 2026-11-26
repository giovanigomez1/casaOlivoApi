import { randomInt } from 'node:crypto'
const CHARACTERS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789'
const CODE_LENGTH = 6

export default function generateCode() {
  let code = ''

  for (let i = 0; i < CODE_LENGTH; i++) {
    const randomIndex = randomInt(CHARACTERS.length)
    code += CHARACTERS[randomIndex]
  }
  return `CO-${code}`
}
