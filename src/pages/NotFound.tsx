import { BackLink } from '../components/ui/BackLink/BackLink'
import { PageTitle } from '../components/ui/PageTitle/PageTitle'

export function NotFound() {
  return (
    <>
      <BackLink to="/">Volver al dashboard</BackLink>
      <PageTitle subtitle="La dirección que buscás no existe.">
        Página no encontrada
      </PageTitle>
    </>
  )
}