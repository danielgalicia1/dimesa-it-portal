export interface UserActionState {
  message: string | null
  success: boolean
}

export const initialUserActionState: UserActionState = {
  message: null,
  success: false,
}
