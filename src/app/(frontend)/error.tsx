'use client'

import { useEffect } from 'react'

import { HalamanGagal } from '@/components/layout/HalamanGagal'

export default function Error({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error)
  }, [error])

  return <HalamanGagal retry={retry} />
}
