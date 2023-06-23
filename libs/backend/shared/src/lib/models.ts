import { BackendMessage } from '@izylearn/webapp/notifications'

export function getNotifiedMessage(message: BackendMessage): BackendMessage {
  return { ...message, notified: true }
}
export function getMessage(message: BackendMessage): BackendMessage {
  return { ...message, notified: false }
}
