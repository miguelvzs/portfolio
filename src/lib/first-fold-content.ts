import type { NavId } from "@/lib/i18n-types"

export const profile = {
  name: "Miguel Vaz",
  email: "miguelsouza7970@gmail.com",
  github: "https://github.com/miguelvzs",
  linkedin: "https://linkedin.com/in/miguelvzs",
  url: "https://miguelvaz.vercel.app",
}

export const navItems: { id: NavId; href: string }[] = [
  { id: "about", href: "#about" },
  { id: "experience", href: "#experience" },
  { id: "cases", href: "#cases" },
  { id: "projects", href: "#projects" },
  { id: "notes", href: "#notes" },
  { id: "credentials", href: "#credentials" },
  { id: "contact", href: "#contact" },
]
