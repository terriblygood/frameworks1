import Page from '../components/layout/Page'

function ReportsPage() {
  const kpis = [
    { label: 'Всего дефектов', value: 1240 },
    { label: 'Открыто', value: 312 },
    { label: 'В работе', value: 587 },
    { label: 'На проверке', value: 96 },
    { label: 'Закрыто', value: 245 },
  ]
  return (
    <Page>
      <div className="container-page py-10">
        <h1 className="text-2xl font-semibold">Отчеты</h1>
        <div className="mt-6 grid grid-cols-2 md:grid-cols-5 gap-4">
          {kpis.map(i => (
            <div key={i.label} className="p-4 rounded-2xl bg-gray-900 border border-gray-800 shadow-soft">
              <div className="text-xs text-gray-400">{i.label}</div>
              <div className="text-2xl font-semibold mt-2">{i.value}</div>
            </div>
          ))}
        </div>
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl bg-gray-900 border border-gray-800 shadow-soft p-6">
            <div className="text-sm text-gray-300">Распределение по статусам</div>
            <div className="mt-4 h-56 grid grid-cols-4 gap-3">
              <div className="bg-brand-500/30 rounded-xl" />
              <div className="bg-brand-500/40 rounded-xl" />
              <div className="bg-brand-500/60 rounded-xl" />
              <div className="bg-brand-500/80 rounded-xl" />
            </div>
          </div>
          <div className="rounded-2xl bg-gray-900 border border-gray-800 shadow-soft p-6">
            <div className="text-sm text-gray-300">Дефекты по проектам</div>
            <div className="mt-4 h-56 grid grid-rows-5 gap-3">
              <div className="bg-gray-800 rounded-xl" />
              <div className="bg-gray-800 rounded-xl" />
              <div className="bg-gray-800 rounded-xl" />
              <div className="bg-gray-800 rounded-xl" />
              <div className="bg-gray-800 rounded-xl" />
            </div>
          </div>
        </div>
      </div>
    </Page>
  )
}

export default ReportsPage


