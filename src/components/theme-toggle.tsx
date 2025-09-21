"use client"

import * as React from "react"
import { MoonIcon, SunIcon } from "@radix-ui/react-icons"

import { Button } from "@/components/ui/button"

export function ThemeToggle() {
  const [theme, setTheme] = React.useState<'light' | 'dark'>('light');

  React.useEffect(() => {
    const isDarkMode = document.documentElement.classList.contains('dark');
    setTheme(isDarkMode ? 'dark' : 'light');
  }, [])
  
  const toggleTheme = () => {
    if (theme === 'light') {
        document.documentElement.classList.add('dark')
        setTheme('dark');
    } else {
        document.documentElement.classList.remove('dark')
        setTheme('light');
    }
  }

  return (
    <Button variant="ghost" className="w-full justify-start gap-2" size="sm" onClick={toggleTheme}>
        <SunIcon className="h-[1.2rem] w-[1.2rem] rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
        <MoonIcon className="absolute h-[1.2rem] w-[1.2rem] rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
        <span>Toggle theme</span>
    </Button>
  )
}
