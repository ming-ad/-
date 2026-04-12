// src/utils/theme.js
// 主题切换工具
export const getCurrentTheme = () => {
  return localStorage.getItem('theme') || 'light'
}

export const setTheme = (theme) => {
  localStorage.setItem('theme', theme)
  document.documentElement.setAttribute('data-theme', theme)
}

export const toggleTheme = () => {
  const currentTheme = getCurrentTheme()
  const newTheme = currentTheme === 'light' ? 'dark' : 'light'
  setTheme(newTheme)
  return newTheme
}

export const initTheme = () => {
  const theme = getCurrentTheme()
  setTheme(theme)
}