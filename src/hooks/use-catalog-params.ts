import { useRouter } from '@void/react'
import { useNavigationState } from '@/lib/navigation-state'
import { buildHref, type SearchParams } from '@/lib/url-state'
import { cleanSearch, searchParamsFromUrl } from '@/lib/search-schema'

export function useCatalogParams() {
  const router = useRouter()
  const navigation = useNavigationState()
  const current = searchParamsFromUrl(router.query)
  const pending = navigation.pending && navigation.pathname === '/'

  async function replace(next: SearchParams): Promise<void> {
    await router.visit(buildHref(cleanSearch(next)), { preserveScroll: true, replace: true })
  }

  return { current, pending, replace }
}
