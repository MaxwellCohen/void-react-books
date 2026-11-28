import { useRouter } from '@void/react'
import { buttonClasses } from '@/components/ui/button'
import { EmptyState } from '@/components/ui/empty-state'
import { BackToBooksLink } from '@/features/book/components/back-to-books-link'
import { BookNotFound } from '@/features/book/components/book-not-found'

export default function NotFound() {
  const isBookPath = /^\/[^/]+\/?$/.test(useRouter().path)

  if (isBookPath) {
    return (
      <div className="flex flex-1 flex-col px-4 py-5 sm:px-6">
        <BackToBooksLink className="mb-6" />
        <BookNotFound />
      </div>
    )
  }

  return (
    <EmptyState body="That page doesn't exist." title="Page not found">
      <a className={buttonClasses({ className: 'mt-1', variant: 'secondary' })} href="/">
        Back to the shelf
      </a>
    </EmptyState>
  )
}
