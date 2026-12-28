export interface ProjectItem {
  id: string
  title: string
  description: string
  tags: string[]
  visualType: 'vida' | 'fashion' | 'security'
  note: string
}

export interface ProjectsSectionProps {
  projects: ProjectItem[]
}
