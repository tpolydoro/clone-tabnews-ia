import { expect, test } from 'vitest'

const baseUrl = 'http://127.0.0.1:3100'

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
