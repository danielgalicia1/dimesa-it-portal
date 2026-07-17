"use client"

import { createContext, type ReactNode } from "react"

import type { Person } from "@/types/person"

interface UserContextValue {
  users: readonly Person[]
  source: "Supabase PostgreSQL"
}

export const UserContext = createContext<UserContextValue | null>(null)

interface UserProviderProps {
  children: ReactNode
  initialUsers: readonly Person[]
}

export function UserProvider({ children, initialUsers }: UserProviderProps) {
  return (
    <UserContext.Provider value={{ users: initialUsers, source: "Supabase PostgreSQL" }}>
      {children}
    </UserContext.Provider>
  )
}
