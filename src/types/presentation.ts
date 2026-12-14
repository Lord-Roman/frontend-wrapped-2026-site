import type { Component } from 'vue'

export interface SlideDefinition {
  key: string
  eyebrow: string
  title: string
  component: Component
  draft?: boolean
}

export interface EditorialItem {
  title: string
  description: string
}

export interface EditorialContent {
  key: string
  eyebrow: string
  title: string
  subtitle: string
  items: EditorialItem[]
  prompts: string[]
}
