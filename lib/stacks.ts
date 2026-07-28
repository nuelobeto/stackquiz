export interface IStack {
  title: string
  url: string
  icon: string
  description?: string
}

export const STACKS: IStack[] = [
  {
    title: "JavaScript",
    url: "#",
    icon: "JavaScript-logo.png",
    description: "Closures, async, prototypes, and the quirks in between.",
  },
  {
    title: "TypeScript",
    url: "#",
    icon: "typescript-logo.svg",
    description: "Types, generics, and inference that actually holds up.",
  },
  {
    title: "React",
    url: "#",
    icon: "react-icon.webp",
    description: "Hooks, rendering behavior, and state management patterns.",
  },
  {
    title: "Next",
    url: "#",
    icon: "next-logo.jpeg",
    description: "Routing, rendering strategies, and the App Router model.",
  },
] as const

export type StackTitle = (typeof STACKS)[number]["title"]
