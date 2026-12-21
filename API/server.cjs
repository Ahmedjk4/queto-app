const express = require("express")
const cors = require("cors")
const fs = require("fs")
const path = require("path")
const crypto = require("crypto")

const app = express()
const dataFile = path.join(__dirname, "quotes.json")

app.use(cors())
app.use(express.json())

function readQuotes() {
  if (!fs.existsSync(dataFile)) {
    const seed = [
      { id: crypto.randomUUID(), text: "Small steps every day add up.", author: "Unknown", likes: 0, createdAt: new Date().toISOString() },
      { id: crypto.randomUUID(), text: "Make it simple, then make it better.", author: "Unknown", likes: 0, createdAt: new Date().toISOString() }
    ]
    fs.writeFileSync(dataFile, JSON.stringify(seed, null, 2))
  }
  return JSON.parse(fs.readFileSync(dataFile, "utf-8"))
}

function saveQuotes(items) {
  fs.writeFileSync(dataFile, JSON.stringify(items, null, 2))
}

app.get("/api/health", (req, res) => {
  res.json({ ok: true })
})

app.get("/api/quotes", (req, res) => {
  const items = readQuotes()
  res.json(items)
})

app.get("/api/quotes/random", (req, res) => {
  const items = readQuotes()
  if (items.length === 0) return res.status(404).json({ message: "No quotes yet" })
  const item = items[Math.floor(Math.random() * items.length)]
  res.json(item)
})

app.post("/api/quotes", (req, res) => {
  const text = (req.body.text || "").trim()
  const author = (req.body.author || "Unknown").trim()
  if (!text) {
    return res.status(400).json({ message: "text is required" })
  }

  const items = readQuotes()
  const item = {
    id: crypto.randomUUID(),
    text,
    author: author || "Unknown",
    likes: 0,
    createdAt: new Date().toISOString()
  }
  items.unshift(item)
  saveQuotes(items)
  res.status(201).json(item)
})

app.post("/api/quotes/:id/like", (req, res) => {
  const items = readQuotes()
  const item = items.find((q) => q.id === req.params.id)
  if (!item) return res.status(404).json({ message: "Quote not found" })
  item.likes += 1
  saveQuotes(items)
  res.json(item)
})

app.delete("/api/quotes/:id", (req, res) => {
  const items = readQuotes()
  const next = items.filter((q) => q.id !== req.params.id)
  if (next.length === items.length) {
    return res.status(404).json({ message: "Quote not found" })
  }
  saveQuotes(next)
  res.json({ message: "deleted" })
})

const port = process.env.PORT || 5000
app.listen(port, () => {
  console.log(`Queto API running on port ${port}`)
})
