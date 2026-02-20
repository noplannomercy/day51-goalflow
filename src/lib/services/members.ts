import type { Member } from '@/types'
import { getAll, getById, create, update, remove, STORAGE_KEYS } from '@/lib/storage'

const KEY = STORAGE_KEYS.members

export function getMembers(): Member[] {
  return getAll<Member>(KEY)
}

export function getMemberById(id: string): Member | null {
  return getById<Member>(KEY, id)
}

export function createMember(data: Omit<Member, 'id' | 'createdAt'>): Member {
  return create<Member>(KEY, data)
}

export function updateMember(id: string, partial: Partial<Member>): Member | null {
  return update<Member>(KEY, id, partial)
}

export function deleteMember(id: string): void {
  remove(KEY, id)
}
