export interface BackendMessage {
  status: number
  state: BackendMessageState
  operation: BackendMessageOperation
  message: string
  payload?: any
}

declare type BackendMessageState = 'SUCCESS' | 'WARNING' | 'ERROR' | 'INFO'
declare type BackendMessageOperation =
  | 'RECUPERATION'
  | 'MISE A JOUR'
  | 'CREATION'
  | 'SUPPRESSION'

export function isBackendMessage(
  value: BackendMessage
): value is BackendMessage {
  return (
    value !== null &&
    value !== undefined &&
    'status' in value &&
    'state' in value &&
    'operation' in value &&
    'message' in value
  )
}
