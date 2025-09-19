import Page from '../components/layout/Page'

function SettingsPage() {
  return (
    <Page>
      <div className="container-page py-10">
        <h1 className="text-2xl font-semibold">Настройки</h1>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-6 rounded-2xl bg-gray-900 border border-gray-800 shadow-soft">
            <div className="text-sm text-gray-300">Профиль</div>
            <div className="mt-4 grid grid-cols-2 gap-4">
              <input className="px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 outline-none" placeholder="Имя" />
              <input className="px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 outline-none" placeholder="Email" />
              <input className="px-4 py-3 rounded-xl bg-gray-800 border border-gray-700 outline-none col-span-2" placeholder="Должность" />
            </div>
            <div className="mt-4">
              <button className="px-4 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-sm">Сохранить</button>
            </div>
          </div>
          <div className="p-6 rounded-2xl bg-gray-900 border border-gray-800 shadow-soft">
            <div className="text-sm text-gray-300">Команда</div>
            <div className="mt-4 space-y-3">
              {['manager@company.ru','engineer@company.ru','observer@company.ru'].map(m => (
                <div key={m} className="flex items-center justify-between p-3 rounded-xl bg-gray-800 border border-gray-700">
                  <div className="text-gray-200 text-sm">{m}</div>
                  <div className="text-gray-400 text-xs">приглашен</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Page>
  )
}

export default SettingsPage


