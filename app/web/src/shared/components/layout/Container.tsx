import { type ReactNode } from 'react'
import Loading from '../ui/Loading'

function Container({children, loading}: {children: ReactNode, loading?: boolean}) {
  return (
    loading ? <Loading /> : <div className="container mx-auto px-4">
      {children}
    </div>
  )
}

export default Container