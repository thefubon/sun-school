'use client'

import { HugeiconsIcon } from '@hugeicons/react'
import {
  ArrowLeft01Icon,
  ArrowRight01Icon,
  ArrowRight02Icon,
  BookBookmark01Icon,
  BookOpen01Icon,
  Briefcase01Icon,
  Building02Icon,
  Calendar01Icon,
  CallIcon,
  Cancel01Icon,
  CheckmarkCircle01Icon,
  Clock01Icon,
  Download01Icon,
  FavouriteIcon,
  File01Icon,
  GraduationCapIcon,
  Home09Icon,
  Compass01Icon,
  Location01Icon,
  Mail01Icon,
  Menu01Icon,
  Navigation03Icon,
  PuzzleIcon,
  QuoteDownIcon,
  SparklesIcon,
  Sun01Icon,
  Target01Icon,
  UserGroupIcon,
  UserIcon,
} from '@hugeicons/core-free-icons'
import type { IconSvgElement } from '@hugeicons/react'

type IconProps = {
  className?: string
  strokeWidth?: number
}

function createIcon(icon: IconSvgElement) {
  return function Icon({ className, strokeWidth = 1.5 }: IconProps) {
    return (
      <HugeiconsIcon icon={icon} className={className} strokeWidth={strokeWidth} />
    )
  }
}

export const Home = createIcon(Home09Icon)
export const Compass = createIcon(Compass01Icon)
export const Sun = createIcon(Sun01Icon)
export const BookOpen = createIcon(BookOpen01Icon)
export const Puzzle = createIcon(PuzzleIcon)
export const Heart = createIcon(FavouriteIcon)
export const Sparkles = createIcon(SparklesIcon)
export const Users = createIcon(UserGroupIcon)
export const GraduationCap = createIcon(GraduationCapIcon)
export const ArrowRight = createIcon(ArrowRight01Icon)
export const Forward = createIcon(ArrowRight02Icon)
export const ArrowLeft = createIcon(ArrowLeft01Icon)
export const MapPin = createIcon(Location01Icon)
export const Phone = createIcon(CallIcon)
export const Clock = createIcon(Clock01Icon)
export const Mail = createIcon(Mail01Icon)
export const Navigation = createIcon(Navigation03Icon)
export const Briefcase = createIcon(Briefcase01Icon)
export const Quote = createIcon(QuoteDownIcon)
export const CheckCircle = createIcon(CheckmarkCircle01Icon)
export const Target = createIcon(Target01Icon)
export const BookMarked = createIcon(BookBookmark01Icon)
export const Download = createIcon(Download01Icon)
export const Menu = createIcon(Menu01Icon)
export const X = createIcon(Cancel01Icon)
export const Building2 = createIcon(Building02Icon)
export const Calendar = createIcon(Calendar01Icon)
export const FileText = createIcon(File01Icon)
export const User = createIcon(UserIcon)
