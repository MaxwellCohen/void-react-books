import { useNavigation, useRouter } from '@void/react'
import { useEffect, useRef } from 'react'

type NavigationState = { pending: boolean; pathname: string | null }

let count = 0

/** Number of client-side navigations since the first page load. */
export function clientNavigationCount() {
  return count
}

/** Mounted once in the root layout: counts committed client-side navigations. */
export function useTrackClientNavigations() {
  const href = useRouter().url.href
  const first = useRef(true)
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    count += 1
  }, [href])
}

export function useNavigationState(): NavigationState {
  const navigation = useNavigation()
  const pending = navigation.state !== 'idle'
  return { pending, pathname: pending ? (navigation.location?.pathname ?? null) : null }
}
