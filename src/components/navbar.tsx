import { lazy, Suspense, useEffect, useRef, useState } from "react"
import { Menu, Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { LanguageSwitcher } from "@/components/language-switcher"
import { useTheme } from "@/lib/theme"
import { useFirstFoldI18n } from "@/lib/i18n"

const MobileMenu = lazy(() => import("@/components/mobile-menu"))

export function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const { t, content } = useFirstFoldI18n()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [menuMounted, setMenuMounted] = useState(false)
  const menuTriggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Cancela a abertura mesmo se o usuário apertar Escape antes de o pacote MobileMenu terminar de carregar.
  useEffect(() => {
    if (!menuOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return
      setMenuOpen(false)
      menuTriggerRef.current?.focus()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [menuOpen])

  return (
    <header
      className={
        "sticky top-0 z-40 border-b transition-colors duration-300 " +
        (scrolled
          ? "border-border bg-background/85 backdrop-blur-lg"
          : "border-transparent bg-transparent")
      }
    >
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-6 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <a
          href="#hero"
          className="justify-self-start rounded-sm py-3 font-mono text-sm tracking-tight text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          miguelvzs
        </a>

        <nav aria-label={t.aria.mainNav} className="hidden items-center gap-6 lg:flex">
          {content.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="py-3 text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-1 justify-self-end md:gap-2">
          <LanguageSwitcher />

          <Button
            variant="ghost"
            size="icon-sm"
            className="size-11"
            onClick={toggleTheme}
            aria-label={theme === "dark" ? t.aria.themeLight : t.aria.themeDark}
          >
            {theme === "dark" ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </Button>

          <Button
            ref={menuTriggerRef}
            variant="ghost"
            size="icon-sm"
            className="size-11 lg:hidden"
            aria-label={t.aria.openMenu}
            aria-expanded={menuOpen}
            aria-haspopup="dialog"
            onClick={() => {
              setMenuMounted(true)
              setMenuOpen(true)
            }}
          >
            <Menu className="size-4" />
          </Button>
          {menuMounted && (
            <Suspense fallback={null}>
              <MobileMenu
                open={menuOpen}
                onOpenChange={setMenuOpen}
                triggerRef={menuTriggerRef}
                title={content.profile.name}
                navLabel={t.aria.mobileNav}
                closeLabel={t.aria.closeMenu}
                items={content.nav}
              />
            </Suspense>
          )}
        </div>
      </div>
    </header>
  )
}
