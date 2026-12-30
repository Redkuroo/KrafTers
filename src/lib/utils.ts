import { clsx, type ClassValue } from 'clsx'
import { extendTailwindMerge } from 'tailwind-merge'

const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ['display', 'title', 'section', 'index', 'statement', 'subtitle', 'lead', 'label'],
      radius: ['field', 'tile', 'button'],
      shadow: ['tile', 'tile-hover', 'float'],
      spacing: ['section', 'nav', 'control'],
      container: ['measure'],
    },
  },
})

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
