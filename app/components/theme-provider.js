"use client"

import * as React from "react"
import { ThemeProvider as NextThemesProvider } from "next-themes"
import { Button } from "./ui/button" // <- ui/button.jsx banana hoga

export function ThemeProvider({ children, ...props }) {
  return (
    <NextThemesProvider {...props}>
      <div className="min-h-screen bg-background text-foreground transition-colors">
        {children}

        {/* Example button to toggle theme */}
        <div className="fixed bottom-4 right-4">
          <Button
            onClick={() =>
              document.documentElement.classList.toggle("dark")
            }
          >
            Toggle Theme
          </Button>
        </div>
      </div>
    </NextThemesProvider>
  )
}
export function ModeToggle() {
  return (
    <Button
      onClick={() =>
        document.documentElement.classList.toggle("dark")
      }
    >
      Toggle Theme
    </Button>
  )
}
