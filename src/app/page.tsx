import { Metadata } from 'next'
import HomePage from '@/components/pages/HomePage'

export const metadata: Metadata = {
  title: 'Home - Smart Technology Solutions in Lagos',
  description: 'Professional smart home automation, fire safety systems, and telecommunications infrastructure solutions in Lagos, Nigeria.',
}

export default function Page() {
  return <HomePage />
}