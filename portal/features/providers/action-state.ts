export interface ProviderActionState {
  message: string | null
  success: boolean
}

export const initialProviderActionState: ProviderActionState = {
  message: null,
  success: false,
}
