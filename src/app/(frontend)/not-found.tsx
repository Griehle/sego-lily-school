import Link from 'next/link'

export default function NotFound() {
  return (
    <div className="container py-24 text-center">
      <h1 className="text-4xl font-bold">Page not found</h1>
      <p className="mt-2 text-muted-foreground">We couldn't find that page.</p>
      <Link href="/" className="mt-6 inline-block underline">Back home</Link>
    </div>
  )
}
