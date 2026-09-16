const fs = require('fs')
const path = require('path')
const sharp = require('sharp')

async function optimizeImages() {
  const publicDir = path.join(__dirname, '..', 'public')
  const files = fs.readdirSync(publicDir).filter(f => f.startsWith('build-log-') && f.endsWith('.jpg'))
  
  let originalTotal = 0
  let newTotal = 0

  for (const file of files) {
    const filePath = path.join(publicDir, file)
    const buffer = fs.readFileSync(filePath)
    originalTotal += buffer.length
    
    const optimized = await sharp(buffer)
      .resize({ width: 900, withoutEnlargement: true })
      .jpeg({ quality: 75, mozjpeg: true, progressive: true })
      .toBuffer()
      
    fs.writeFileSync(filePath, optimized)
    newTotal += optimized.length
    console.log(`${file}: ${(buffer.length / 1024).toFixed(1)} KB -> ${(optimized.length / 1024).toFixed(1)} KB`)
  }

  console.log(`\nOverall: ${(originalTotal / (1024 * 1024)).toFixed(2)} MB -> ${(newTotal / (1024 * 1024)).toFixed(2)} MB (${((1 - newTotal / originalTotal) * 100).toFixed(1)}% reduction)`)
}

optimizeImages().catch(err => {
  console.error(err)
  process.exit(1)
})
