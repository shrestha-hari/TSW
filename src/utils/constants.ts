import type { NavItem, SocialLink } from '@/types'
import { getAssetUrl } from './routing'

export const SITE_CONFIG = {
  name: 'Trikhande Swaraya',
  shortName: 'Trikhande Swaraya',
  title: 'Trikhande Swaraya | Premium Herbs & Herbal Products from Nepal',
  description:
    'Authentic, quality-verified herbs and herbal products from Nepal — Jatamansi, Yarsagumba, Panchaule, Kutki, Tulsi and more — sourced from sustainable Himalayan, hill and Terai farms with a head office in Kathmandu.',
  author: 'Trikhande Swaraya',
  url: 'https://trikhandeswaraya.com',
  email: 'shresthah987@gmail.com',
  secondaryEmail: 'haribahadurshrestha566@gmail.com',
  phone: '9851068067 / 9861080943',
  location: 'Kathmandu, Nepal',
  resumeUrl: getAssetUrl('images/herbs/banner.webp'),
  avatar: getAssetUrl('images/herbs/banner.webp'),
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Herbs', href: '/projects' },
  { label: 'Services', href: '/skills' },
  { label: 'About', href: '/about' },
  { label: 'Tools', href: '/utilities' },
  { label: 'Reviews', href: '/testimonials' },
  { label: 'Contact', href: '/contact' },
]

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: 'youtube',
    label: 'YouTube',
    url: 'https://www.youtube.com/@HariShrestha4',
  },
  {
    platform: 'facebook',
    label: 'Facebook',
    url: 'https://www.facebook.com/hari.shrestha.65666',
  },
  {
    platform: 'tiktok',
    label: 'TikTok',
    url: 'https://www.tiktok.com/@shrestha_h111',
  },
  {
    platform: 'instagram',
    label: 'Instagram',
    url: 'https://www.instagram.com/shrestha366',
  },
  {
    platform: 'github',
    label: 'GitHub',
    url: 'https://github.com/shrestha-hari',
  },
  {
    platform: 'whatsapp',
    label: 'WhatsApp',
    url: 'https://wa.me/9779851068067',
  },
  {
    platform: 'email',
    label: 'Email',
    url: 'mailto:shresthah987@gmail.com',
  },
  {
    platform: 'phone',
    label: 'Call Us',
    url: 'tel:+9779851068067',
  },
]
