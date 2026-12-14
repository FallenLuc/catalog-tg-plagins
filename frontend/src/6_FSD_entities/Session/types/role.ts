import type { ROLES } from "../constant/ROLES"

export type RoleType = (typeof ROLES)[keyof typeof ROLES]
