export interface AccessRequestItem {
  id: number
  reason?: string
  status?: string
  name?: string
  email?: string
  visitor?: {
    name?: string
    email?: string
    linkedInUrl?: string
    linkedinUrl?: string
  }
}

export interface AdminDashboardProps {
  onLogout: () => void
}
