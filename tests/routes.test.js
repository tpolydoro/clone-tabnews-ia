import { Client } from 'pg'
import { expect, test } from 'vitest'

const baseUrl = 'http://127.0.0.1:3100'

test('consulta o status sem validar a resposta', async () => {
  await fetch(`${baseUrl}/api/v1/status`)
})

test('a home retorna 200 e exibe o título Em Construção', async () => {
  const response = await fetch(baseUrl, { redirect: 'manual' })

  expect(response.status).toBe(200)
  expect(await response.text()).toMatch(/<h1\b[^>]*>Em Construção<\/h1>/)
})

test('um endereço inexistente retorna 404', async () => {
  const response = await fetch(`${baseUrl}/pagina-inexistente`, {
    redirect: 'manual',
  })

  expect(response.status).toBe(404)
})

test('o status informa a hora atual e as métricas do PostgreSQL real', async () => {
  const client = new Client({
    host: process.env.POSTGRES_HOST ?? '127.0.0.1',
    database: process.env.POSTGRES_DB,
    user: process.env.POSTGRES_USER,
    password: process.env.POSTGRES_PASSWORD,
  })
  await client.connect()
  try {
    const version = await client.query('SHOW server_version')
    const maximum = await client.query('SHOW max_connections')
    const start = Date.now()
    const response = await fetch(`${baseUrl}/api/v1/status`)
    expect(response.status).toBe(200)
    const { updated_at, dependencies } = await response.json()
    expect(Date.parse(updated_at)).toBeGreaterThanOrEqual(start)
    expect(Date.parse(updated_at)).toBeLessThanOrEqual(Date.now())
    expect(dependencies.database.version).toBe(
      version.rows[0].server_version.split(' ')[0],
    )
    expect(dependencies.database.max_connections).toBe(
      Number(maximum.rows[0].max_connections),
    )
    // A conexão deste teste e a da requisição devem aparecer na contagem.
    expect(Number.isInteger(dependencies.database.opened_connections)).toBe(
      true,
    )
    expect(dependencies.database.opened_connections).toBeGreaterThanOrEqual(2)
    expect(dependencies.database.opened_connections).toBeLessThanOrEqual(
      dependencies.database.max_connections,
    )
  } finally {
    await client.end()
  }
})
