import Navbar from './Navbar'

type Props = {
  children: React.ReactNode
}

function Page({ children }: Props) {
  return (
    <div className="min-h-screen">
      <Navbar />
      {children}
    </div>
  )
}

export default Page


