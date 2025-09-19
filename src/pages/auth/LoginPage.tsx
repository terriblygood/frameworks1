import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { useState } from 'react'
import { useAppDispatch } from '../../app/hooks'
import { signIn } from '../../features/auth/authSlice'

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
})

function LoginPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    const parsed = schema.safeParse({ email, password })
    if (!parsed.success) {
      setError('Проверьте корректность данных')
      return
    }
    dispatch(signIn({
      user: { id: '1', email, name: 'Пользователь', role: 'manager' },
      token: 'dev-token'
    }))
    navigate('/projects')
  }

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md p-8 rounded-2xl bg-neutral-900 border border-neutral-800 shadow-soft">
        <h2 className="text-2xl font-semibold">Вход</h2>
        <form className="mt-6 space-y-4" onSubmit={onSubmit}>
          <div>
            <input value={email} onChange={e=>setEmail(e.target.value)} type="email" placeholder="Email" className="w-full px-4 py-3 rounded-xl bg-neutral-800 border border-neutral-700 outline-none focus:ring-2 focus:ring-brand-500" />
          </div>
          <div>
            <input value={password} onChange={e=>setPassword(e.target.value)} type="password" placeholder="Пароль" className="w-full px-4 py-3 rounded-xl bg-neutral-800 border border-neutral-700 outline-none focus:ring-2 focus:ring-brand-500" />
          </div>
          {error && <div className="text-red-400 text-sm">{error}</div>}
          <button type="submit" className="w-full px-4 py-3 rounded-xl bg-brand-500 hover:bg-brand-600 transition text-white">Войти</button>
        </form>
        <div className="text-neutral-400 text-sm mt-4">Нет аккаунта? <Link to="/auth/register" className="text-brand-400">Зарегистрироваться</Link></div>
      </div>
    </div>
  )
}

export default LoginPage


