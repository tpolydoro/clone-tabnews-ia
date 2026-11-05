const names = ['THIAGO', 'PRISCILA', 'HENRIQUE', 'FELIPE', 'APOLO']

export default function Home() {
  return (
    <main>
      <ul>
        {names.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </main>
  )
}
