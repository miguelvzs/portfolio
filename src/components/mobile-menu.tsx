import type { RefObject } from "react"
import { twMerge } from "tailwind-merge"
import { registerTwMerge } from "@/lib/utils"
import { Sheet, SheetClose, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"

registerTwMerge(twMerge)

type NavItem = { href: string; label: string }

type Props = {
  open: boolean
  onOpenChange: (open: boolean) => void
  triggerRef: RefObject<HTMLButtonElement | null>
  title: string
  navLabel: string
  closeLabel: string
  items: NavItem[]
}

// Menu móvel em pacote separado: o Dialog da Radix só é carregado quando alguém abre o menu.
export default function MobileMenu({
  open,
  onOpenChange,
  triggerRef,
  title,
  navLabel,
  closeLabel,
  items,
}: Props) {
  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        closeLabel={closeLabel}
        onCloseAutoFocus={(e) => {
          e.preventDefault()
          triggerRef.current?.focus()
        }}
      >
        <SheetHeader>
          <SheetTitle>{title}</SheetTitle>
        </SheetHeader>
        <nav aria-label={navLabel} className="flex flex-col gap-1 px-4 pb-4">
          {items.map((item) => (
            <SheetClose asChild key={item.href}>
              <a
                href={item.href}
                className="flex min-h-11 items-center rounded-md px-3 text-base text-foreground hover:bg-muted"
              >
                {item.label}
              </a>
            </SheetClose>
          ))}
        </nav>
      </SheetContent>
    </Sheet>
  )
}
