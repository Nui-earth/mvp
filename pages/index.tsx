import Link from 'next/link'

export default function Home() {
  return (
    <main style={{ padding: 32 }}>
      <h1>File Management App</h1>
      <p>
        <Link href="/signup">Sign Up</Link> | <Link href="/login">Login</Link>
      </p>
    </main>
  )
}
