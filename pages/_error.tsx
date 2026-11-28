import { useRouter } from '@void/react'
import { Button } from '@/components/ui/button'
import { ErrorState } from '@/components/ui/error-state'
import { BackToBooksLink } from '@/features/book/components/back-to-books-link'

export default function ErrorPage() {
  const router = useRouter()
  const path = router.path
  const retry = (
    <Button className="mt-1" onClick={() => void router.refresh()} size="sm" variant="secondary">
      Try again
    </Button>
  )

  if (path === '/') {
    return <ErrorState title="Can't load books">{retry}</ErrorState>
  }

  if (/^\/[^/]+\/?$/.test(path)) {
    return (
      <div className="flex flex-1 flex-col px-4 py-5 sm:px-6">
        <BackToBooksLink className="mb-6" />
        <ErrorState title="Can't load this book">{retry}</ErrorState>
      </div>
    )
  }

  return (
    <ErrorState title="Something went wrong">
      <Button className="mt-1" onClick={() => window.location.assign('/')} size="sm" variant="secondary">
        Back to the shelf
      </Button>
    </ErrorState>
  )
}
