import Page from '../components/layout/Page'

function DefectsPage() {
  const items = [
    { id: 'DF-1001', title: 'Трещина на колонне А3', priority: 'Высокий', status: 'В работе', assignee: 'Иванов И.И.' },
    { id: 'DF-1002', title: 'Коррозия балки 2-12', priority: 'Средний', status: 'Новая', assignee: 'Петров П.П.' },
    { id: 'DF-1003', title: 'Нарушение гидроизоляции кровли', priority: 'Критичный', status: 'На проверке', assignee: 'Сидоров С.С.' },
    { id: 'DF-1004', title: 'Скол плитки на входной группе', priority: 'Низкий', status: 'Закрыта', assignee: 'Кузнецов К.К.' },
  ]
  return (
    <Page>
      <div className="container-page py-10">
        <div className="flex items-end justify-between">
          <h1 className="text-2xl font-semibold">Дефекты</h1>
          <div className="text-sm text-gray-400">Всего: {items.length}</div>
        </div>
        <div className="mt-6 rounded-2xl bg-gray-900 border border-gray-800 shadow-soft overflow-hidden">
          <div className="grid grid-cols-12 px-6 py-3 text-xs uppercase tracking-wide text-gray-400">
            <div className="col-span-2">ID</div>
            <div className="col-span-5">Заголовок</div>
            <div className="col-span-2">Приоритет</div>
            <div className="col-span-2">Статус</div>
            <div className="col-span-1 text-right">Исполнитель</div>
          </div>
          <div className="divide-y divide-gray-800">
            {items.map(row => (
              <div key={row.id} className="grid grid-cols-12 px-6 py-4 text-sm">
                <div className="col-span-2 text-gray-300">{row.id}</div>
                <div className="col-span-5 text-white">{row.title}</div>
                <div className="col-span-2">
                  <span className="px-2 py-1 rounded-md bg-gray-800 text-gray-200">{row.priority}</span>
                </div>
                <div className="col-span-2">
                  <span className="px-2 py-1 rounded-md bg-brand-500/20 text-brand-400">{row.status}</span>
                </div>
                <div className="col-span-1 text-right text-gray-300">{row.assignee}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Page>
  )
}

export default DefectsPage


