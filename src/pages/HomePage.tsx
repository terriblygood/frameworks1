import { Link } from 'react-router-dom'
import Page from '../components/layout/Page'

function HomePage() {
  return (
    <Page>
      <div className="container-page py-16">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-5xl md:text-6xl font-semibold tracking-tight">СистемаКонтроля</h1>
            <p className="text-gray-400 mt-4 max-w-2xl">Единая платформа для регистрации дефектов, назначения задач и контроля статусов на строительных объектах.</p>
            <div className="mt-8 flex gap-4">
              <Link to="/auth/login" className="px-6 py-3 rounded-xl bg-brand-500 hover:bg-brand-600 transition text-white">Войти</Link>
              <Link to="/auth/register" className="px-6 py-3 rounded-xl bg-gray-800 hover:bg-gray-700 transition text-white">Зарегистрироваться</Link>
            </div>
          </div>
        </div>
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-gray-900 border border-gray-800 shadow-soft">
              <div className="text-gray-300 text-lg">Регистрация дефектов</div>
              <div className="text-gray-500 mt-2">Быстрое добавление с приоритетами, сроками и вложениями.</div>
          </div>
            <div className="p-6 rounded-2xl bg-gray-900 border border-gray-800 shadow-soft">
              <div className="text-gray-300 text-lg">Контроль статусов</div>
              <div className="text-gray-500 mt-2">Новая → В работе → На проверке → Закрыта/Отменена.</div>
          </div>
            <div className="p-6 rounded-2xl bg-gray-900 border border-gray-800 shadow-soft">
              <div className="text-gray-300 text-lg">Отчётность</div>
              <div className="text-gray-500 mt-2">Экспорт в CSV/Excel и визуальные отчёты.</div>
          </div>
        </div>
      </div>
    </Page>
  )
}

export default HomePage


