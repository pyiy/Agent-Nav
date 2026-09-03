const urls = [
  'https://away.nyc.mn/skills',
  'https://away.nyc.mn/mcp',
  'https://away.nyc.mn/admin'
]

for (const u of urls) {
  try {
    const res = await fetch(u)
    console.log(`[${res.status}] ${u}`)
  } catch (err) {
    console.error(`FAILED ${u}:`, err.message)
  }
}
