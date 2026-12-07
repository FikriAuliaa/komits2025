import { Container } from '@/components/layout/Container'

export default function Loading() {
  return (
    <Container className="py-20">
      <p role="status" className="text-teks-2">
        Memuat halaman…
      </p>
    </Container>
  )
}
