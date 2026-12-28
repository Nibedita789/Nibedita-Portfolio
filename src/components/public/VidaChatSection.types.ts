export interface ChatMessage {
  id: string
  role: 'bot' | 'user'
  text: string
  timestamp?: string
}

export interface VidaChatResponse {
  sessionId?: string
  answer?: string
}

export interface VidaChatSectionProps {
  visitorId: string | null
}
