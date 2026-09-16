// Simple PDF text extractor using raw stream parsing
const fs = require('fs')
const path = require('path')

const pdfPath = path.join(__dirname, '../manuscripts/The_Build_Log.pdf')
const raw = fs.readFileSync(pdfPath, 'latin1')

// Extract text between BT...ET (Begin Text / End Text) blocks
const textBlocks = []
const btEtRegex = /BT([\s\S]*?)ET/g
let match
while ((match = btEtRegex.exec(raw)) !== null) {
  const block = match[1]
  // Extract strings from Tj and TJ operators
  const tjRegex = /\(([^)]*)\)\s*Tj/g
  const tjAllRegex = /\[([^\]]*)\]\s*TJ/g
  let m2
  while ((m2 = tjRegex.exec(block)) !== null) {
    const decoded = m2[1]
      .replace(/\\n/g, '\n')
      .replace(/\\r/g, '')
      .replace(/\\t/g, ' ')
      .replace(/\\\\/g, '\\')
      .replace(/\\([0-9]{3})/g, (_, oct) => String.fromCharCode(parseInt(oct, 8)))
      .replace(/\\(.)/g, '$1')
    textBlocks.push(decoded)
  }
  while ((m2 = tjAllRegex.exec(block)) !== null) {
    // TJ arrays: alternate strings and kerning numbers
    const inner = m2[1]
    const strRegex = /\(([^)]*)\)/g
    let m3
    while ((m3 = strRegex.exec(inner)) !== null) {
      textBlocks.push(m3[1])
    }
  }
}

const text = textBlocks.join(' ')
  .replace(/ {2,}/g, ' ')
  .replace(/\n{3,}/g, '\n\n')
  .trim()

const outPath = path.join(__dirname, '../manuscripts/The_Build_Log_text.txt')
fs.writeFileSync(outPath, text, 'utf8')
console.log('Extracted chars:', text.length)
console.log('\n--- PREVIEW ---\n')
console.log(text.slice(0, 5000))
