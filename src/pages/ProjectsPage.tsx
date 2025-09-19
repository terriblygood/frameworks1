import Page from '../components/layout/Page'

function ProjectsPage() {
  const projects = [
    { id: 'PR-001', name: 'ЖК Северный', city: 'Москва', progress: 68, defects: 24 },
    { id: 'PR-002', name: 'Бизнес-центр Аtria', city: 'Казань', progress: 82, defects: 9 },
    { id: 'PR-003', name: 'Логопарк Восток', city: 'Екатеринбург', progress: 41, defects: 57 },
    { id: 'PR-004', name: 'ЖК Пионер', city: 'Санкт-Петербург', progress: 73, defects: 12 },
    { id: 'PR-005', name: 'Технопарк Sigma', city: 'Новосибирск', progress: 55, defects: 31 },
    { id: 'PR-006', name: 'Складской комплекс 12', city: 'Ростов-на-Дону', progress: 27, defects: 64 },
  ]
  return (
    <Page>
      <div className="container-page py-10">
        <div className="flex items-end justify-between">
          <h1 className="text-2xl font-semibold">Проекты</h1>
          <div className="text-sm text-gray-400">Всего: {projects.length}</div>
        </div>
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
          {projects.map((p) => (
            <div key={p.id} className="p-6 rounded-2xl bg-gray-900 border border-gray-800 shadow-soft">
              <div className="flex items-center justify-between">
                <div className="text-white font-medium">{p.name}</div>
                <div className="text-xs text-gray-400">{p.id}</div>
              </div>
              <div className="text-gray-400 text-sm mt-1">{p.city}</div>
              <div className="mt-4">
                <div className="flex items-center justify-between text-sm">
                  <div className="text-gray-300">Готовность</div>
                  <div className="text-gray-400">{p.progress}%</div>
                </div>
                <div className="mt-2 h-2 rounded-full bg-gray-800">
                  <div className="h-2 rounded-full bg-brand-500" style={{ width: `${p.progress}%` }} />
                </div>
              </div>
              <div className="mt-4 flex items-center justify-between text-sm">
                <div className="text-gray-300">Дефектов</div>
                <div className="text-gray-400">{p.defects}</div>
              </div>
              <div className="mt-5 flex gap-3">
                <a className="px-4 py-2 rounded-xl bg-brand-500 hover:bg-brand-600 text-white text-sm" href={`/defects?project=${p.id}`}>Открыть дефекты</a>
                <a className="px-4 py-2 rounded-xl bg-gray-800 hover:bg-gray-700 text-white text-sm" href={`/reports?project=${p.id}`}>Отчёты</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Page>
  )
}

export default ProjectsPage


