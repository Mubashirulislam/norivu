'use client'
import { createContext, useContext, useState } from 'react'
const Ctx = createContext()
export function LangProvider({ children }) {
  const [lang, setLang] = useState('de')
  return <Ctx.Provider value={{ lang, setLang }}>{children}</Ctx.Provider>
}
export function useLang() { return useContext(Ctx) }
