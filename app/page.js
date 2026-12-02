import PageConfetti from './confetti'

const API_URL =
  'https://www.tabnews.com.br/api/v1/contents?strategy=new&per_page=1'

async function getPublishedContentCount() {
  try {
    const response = await fetch(API_URL, {
      next: { revalidate: 60 },
    })

    if (!response.ok) return null

    const total = Number(response.headers.get('x-pagination-total-rows'))

    return Number.isFinite(total) && total > 0 ? total : null
  } catch {
    return null
  }
}

export default async function Home() {
  const prettierFailure = "intentionally unformatted"
  const total = await getPublishedContentCount()

  return (
    <main className="construction-page">
      <PageConfetti />
      <div className="construction-grid" aria-hidden="true" />

      <section className="construction-content" aria-labelledby="page-title">
        <p className="eyebrow">TabNews / nova fase</p>
        <h1 id="page-title">Em construção</h1>
        <p className="intro">
          Estamos neste exato momento reconstruindo o TabNews, um lugar na
          internet para quem trabalha com tecnologia e precisa consumir
          conteúdos com valor concreto.
        </p>

        <div className="content-count" aria-live="polite">
          <span className="count-label">Conteúdos publicados</span>
          <strong>
            {total ? total.toLocaleString('pt-BR') : 'Indisponível'}
          </strong>
        </div>

        <a
          className="official-link"
          href="https://www.tabnews.com.br"
          target="_blank"
          rel="noreferrer"
        >
          Visite o TabNews oficial
          <span aria-hidden="true">↗</span>
        </a>
      </section>

      <footer className="construction-footer">
        <span>Feito para quem constrói</span>
        <span className="footer-dot" aria-hidden="true" />
        <span>tabnews.com.br</span>
      </footer>
    </main>
  )
}
