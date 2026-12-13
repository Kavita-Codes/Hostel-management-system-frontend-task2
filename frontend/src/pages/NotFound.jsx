import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="min-h-screen grid place-items-center bg-white text-black p-4 text-center">
      <div>
        <h1 className="text-5xl font-bold text-violet-600">404</h1>
        <p className="mt-2 text-black/60">Page not found</p>
        <Link
          to="/"
          className="inline-block mt-5 px-5 py-2.5 rounded-lg bg-violet-600 text-white font-medium"
        >
          Go to Dashboard
        </Link>
      </div>
    </div>
  )
}
