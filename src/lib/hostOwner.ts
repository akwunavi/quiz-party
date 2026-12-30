import { createContext } from 'react'

/** Only gates the menu. Authorization happens again on each request. */
export const HostOwner = createContext<string | null>(null)
