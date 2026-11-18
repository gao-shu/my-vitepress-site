/**
 * 根据 Git 历史生成 docs/notes/recent.md
 * 用法：node scripts/generate-recent-notes.mjs
 */
import { execSync } from 'node:child_process'
import { existsSync, readFileSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const limit = 20

const raw = execSync(
  'git log --pretty=format:DATE:%ad --date=short --name-only -- docs/ --diff-filter=ACMR',
  { cwd: root, encoding: 'utf8' }
)

const latest = new Map()
let date = null
for (const line of raw.split(/\r?\n/)) {
  const dm = line.match(/^DATE:(\d{4}-\d{2}-\d{2})$/)
  if (dm) {
    date = dm[1]
    continue
  }
  if (!line.endsWith('.md') || line.includes('.vitepress')) continue
  const path = line.replace(/\\/g, '/')
  if (!latest.has(path)) latest.set(path, date)
}

function toLink(rel) {
  let link = '/' + rel.replace(/\.md$/, '')
  if (link.endsWith('/index')) link = link.slice(0, -5) || '/'
  return link
}

function titleOf(absPath, fallback) {
  if (!existsSync(absPath)) return null
  const text = readFileSync(absPath, 'utf8')
  const m = text.match(/^#\s+(.+)$/m)
  return m ? m[1].trim() : fallback
}

const rows = []
for (const [path, d] of latest) {
  const rel = path.replace(/^docs\//, '')
  if (/^(plan\/|ai-coding-)/.test(rel)) continue
  const abs = join(root, 'docs', rel)
  const title = titleOf(abs, rel)
  if (!title) continue
  rows.push({ date: d, link: toLink(rel), title })
  if (rows.length >= limit) break
}

const byDate = new Map()
for (const row of rows) {
  if (!byDate.has(row.date)) byDate.set(row.date, [])
  byDate.get(row.date).push(row)
}

const sections = [...byDate.entries()]
  .map(([d, items]) => {
    const list = items.map((i) => `- [${i.title}](${i.link})`).join('\n')
    return `## ${d}\n\n${list}`
  })
  .join('\n\n')

const md = `# 最近更新

按 Git 最近提交整理（仅列出仓库中仍存在的页面）。单页底部的「最后更新」以该文件自身提交时间为准。

> 需要刷新本列表时，在仓库根目录执行：\`npm run notes:recent\`

${sections}

## 分区入口

返回 [笔记总览](/notes/)，或直接进入 [技术体系](/tech-system/) / [就业与面试](/guide/) / [开发工具](/devtools/)。
`

writeFileSync(join(root, 'docs/notes/recent.md'), md, 'utf8')
console.log(`Wrote docs/notes/recent.md (${rows.length} pages)`)
