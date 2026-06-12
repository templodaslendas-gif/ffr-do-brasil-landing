export interface NavLink {
  label: string
  href: string
}

export interface Solution {
  id: string
  title: string
  description: string
  icon: string
}

export interface PortfolioItem {
  id: string
  title: string
  description: string
  tags: readonly string[]
  badge: boolean
}

export interface HowItWorksStep {
  step: number
  title: string
  description: string
}

export interface FAQItem {
  question: string
  answer: string
}

export interface LeadFormData {
  name: string
  email: string
  phone: string
  service: string
  message: string
}

export type AnimationVariant = 'fade-up' | 'fade-in' | 'slide-left' | 'slide-right'
