import { client } from './lib'

const names = process.argv.slice(2)
if (!names.length) {
  console.error('usage: pnpm seed <settings|home|...>')
  process.exit(1)
}
for (const n of names) {
  console.log(`seeding ${n}`)
  await (await import(`./pages/${n}.ts`)).default()
}
await (await client()).destroy()
process.exit(0)
