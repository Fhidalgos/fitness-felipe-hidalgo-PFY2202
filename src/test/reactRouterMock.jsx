import { jest } from '@jest/globals'

// Simulador de navegación utilizado únicamente por Jest
export function MemoryRouter({ children }) {
  return <>{children}</>
}

export function Link({ to, children, ...props }) {
  return (
    <a href={to} {...props}>
      {children}
    </a>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export const useParams = jest.fn(() => ({
  id: '1',
}))
