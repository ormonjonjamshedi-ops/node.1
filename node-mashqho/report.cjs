const fs = require("node:fs/promises")
const path = require("node:path")

async function main() {
  const inputFile = process.argv[2]

  if (!inputFile) {
    throw new Error("Usage: node report.cjs <text-file>")
  }

  let text
  try {
    text = await fs.readFile(inputFile, "utf8")
  } catch (error) {
    if (error.code !== "ENOENT") throw error
    throw new Error("File not found: " + inputFile)
  }

  const wordCount = text.match(/\S+/g)?.length ?? 0
  const report = `File name: ${path.basename(inputFile)}\nWord count: ${wordCount}\n`

  await fs.mkdir("output", { recursive: true })
  await fs.writeFile("output/report.txt", report, "utf8")
}

main().catch(error => {
  console.error(error.message)
  process.exitCode = 1
})
