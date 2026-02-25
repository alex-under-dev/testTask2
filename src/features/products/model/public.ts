import { restore, createEvent } from 'effector'

export const setSearch = createEvent<string>()
export const $search = restore(setSearch,'')

