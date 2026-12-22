import React, { createContext, useEffect, useState } from 'react'

type ContextType = {
  isLightTheme: boolean
  setTheme: (lightTheme: boolean) => void
}

export const ThemeContext = createContext<ContextType>({} as ContextType)

const getCachedTheme = (): boolean => localStorage.getItem('theme') !== 'dark'

export const ThemeContextProvider: React.FC<React.PropsWithChildren> = ({
  children,
}) => {
  const [isLightTheme, setIsLightTheme] = useState<boolean>(getCachedTheme)

  useEffect(() => {
    document.documentElement.dataset.bsTheme = isLightTheme ? 'light' : 'dark'
  }, [isLightTheme])

  const setTheme = (lightTheme: boolean): void => {
    setIsLightTheme(lightTheme)
    localStorage.setItem('theme', lightTheme ? 'light' : 'dark')
  }

  return (
    <ThemeContext.Provider value={{ isLightTheme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}
