import { useEffect, useState } from 'react'
import { getMenuItems, getFeaturedItems } from '../firebase/menuService'

export function useMenuItems() {
  const [items, setItems] = useState([])
  const [source, setSource] = useState('loading')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    getMenuItems()
      .then(({ items: menuItems, source: dataSource }) => {
        if (!active) return
        setItems(menuItems)
        setSource(dataSource)
      })
      .catch((err) => {
        if (!active) return
        setError(err.message)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  return { items, source, loading, error }
}

export function useFeaturedItems() {
  const [items, setItems] = useState([])
  const [source, setSource] = useState('loading')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    getFeaturedItems()
      .then(({ items: featuredItems, source: dataSource }) => {
        if (!active) return
        setItems(featuredItems)
        setSource(dataSource)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [])

  return { items, source, loading }
}
