import { useEffect } from 'react'

const SITE_NAME = 'Food Paradise'

export function usePageTitle(title, description) {
  useEffect(() => {
    const previousTitle = document.title
    document.title = title ? `${title} | ${SITE_NAME}` : `${SITE_NAME} | BBQ Restaurant`

    const meta = document.querySelector('meta[name="description"]')
    const previousDescription = meta?.getAttribute('content') || ''

    if (description && meta) {
      meta.setAttribute('content', description)
    }

    return () => {
      document.title = previousTitle
      if (meta) meta.setAttribute('content', previousDescription)
    }
  }, [title, description])
}
