import { Link } from 'react-router-dom'
import { useAppSelector } from '../../app/hooks'

function Navbar() {
  const user = useAppSelector(s => s.auth.user)
  return (
    <header className="border-b border-gray-800 bg-gray-900/80 backdrop-blur">
      <div className="container-page h-16 flex items-center justify-between">
        <Link to="/" className="text-white font-semibold">СистемаКонтроля</Link>
        <nav className="flex items-center gap-6 text-sm text-gray-300">
          <Link to="/projects">Проекты</Link>
          <Link to="/defects">Дефекты</Link>
          <Link to="/reports">Отчеты</Link>
          <Link to="/settings">Настройки</Link>
          {!user && <Link to="/auth/login" className="ml-4">Войти</Link>}
        </nav>
      </div>
    </header>
  )
}

export default Navbar


