import type { ROLES } from "../constant/ROLES"

export type Role = (typeof ROLES)[keyof typeof ROLES]
