import { useContext } from 'react'
import AppContext from '../context/AppContext'
import Box from './Box'

function BooleanDemo() {
  const { isDark, setIsDark } = useContext(AppContext)
  return (
    <Box title="3. Boolean" type="true / false">
      <p className="ctx-value">{String(isDark)}</p>
      <button onClick={() => setIsDark(!isDark)}>
        Switch to {isDark ? 'Light' : 'Dark'} mode
      </button>
      <p className="ctx-hint">The whole page changes colour - it reads the same value!</p>
    </Box>
  )
}

export default BooleanDemo
