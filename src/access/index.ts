import type { Access, FieldAccess } from 'payload'

type UserWithRole = { role?: 'admin' | 'editor' | null } | null | undefined

const roleOf = (user: unknown) => (user as UserWithRole)?.role

/** Siapa pun yang sudah login (Admin atau Editor). */
export const isLoggedIn: Access = ({ req }) => Boolean(req.user)

/** Hanya role Admin. */
export const isAdmin: Access = ({ req }) => roleOf(req.user) === 'admin'

export const isAdminField: FieldAccess = ({ req }) => roleOf(req.user) === 'admin'

/** Admin boleh semua pengguna; Editor hanya dirinya sendiri. */
export const isAdminOrSelf: Access = ({ req }) => {
  if (!req.user) return false
  if (roleOf(req.user) === 'admin') return true
  return { id: { equals: req.user.id } }
}

export const isAdminUser = (user: unknown) => roleOf(user) === 'admin'
