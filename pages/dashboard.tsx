import { useEffect, useState } from 'react'

export default function Dashboard() {
  const [docs, setDocs] = useState<any[]>([])
  const [file, setFile] = useState<File | null>(null)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('/api/documents').then(res => res.json()).then(setDocs)
  }, [])

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault()
    if (!file) return
    setError('')
    const formData = new FormData()
    formData.append('file', file)
    const res = await fetch('/api/upload', {
      method: 'POST',
      body: formData
    })
    if (res.ok) {
      const doc = await res.json()
      setDocs(d => [doc, ...d])
    } else {
      setError('Upload failed')
    }
  }

  return (
    <main style={{ padding: 32 }}>
      <h2>Your Documents</h2>
      <form onSubmit={handleUpload}>
        <input type="file" onChange={e => setFile(e.target.files?.[0] || null)} />
        <button type="submit">Upload</button>
      </form>
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <ul>
        {docs.map(doc => (
          <li key={doc.id}>
            <a href={doc.filepath} target="_blank" rel="noopener noreferrer">{doc.filename}</a>
          </li>
        ))}
      </ul>
    </main>
  )
}
