import './ContextDemo.css'
import AppProvider from './context/AppProvider'
import Layout from './components/Layout'

// Everything inside <AppProvider> can use the shared data
function App() {
  return (
    <AppProvider>
      <Layout />
    </AppProvider>
  )
}

export default App
