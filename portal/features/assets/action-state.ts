export interface AssetActionState {
  message: string | null
  success: boolean
}

export const initialAssetActionState: AssetActionState = {
  message: null,
  success: false,
}
