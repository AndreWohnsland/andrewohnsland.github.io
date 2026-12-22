import React from 'react'
import { BrowserRouter } from 'react-router-dom'
import NavBar from './components/Navbar/Navbar'
import Footer from './components/Footer'
import SwitchComponent from './components/SwitchComponent'
import { QueryClient, QueryClientProvider } from 'react-query'
import { ReactQueryDevtools } from 'react-query/devtools'

const App: React.FC = () => {
  const queryClient = new QueryClient()

  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <div className="App">
          <NavBar />
          <SwitchComponent />
          <Footer />
        </div>
        {import.meta.env.VITE_APP_DEV === 'true' && (
          <ReactQueryDevtools initialIsOpen={false} />
        )}
      </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App
