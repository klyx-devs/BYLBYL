import React from 'react'
import ReactDOM from 'react-dom/client'
import { flushSync } from 'react-dom'
import App from './App'
import './styles.css'

const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('Не найден элемент #root')

const root = ReactDOM.createRoot(rootElement)
// Сначала монтируем React, затем убираем экран загрузки.
flushSync(() => root.render(<React.StrictMode><App /></React.StrictMode>))
document.getElementById('app-boot-status')?.remove()
