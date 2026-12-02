import { useContext } from 'react'
import AppContext from '../context/AppContext'
import Box from './Box'

// STEP 3: useContext reads the shared data - no props needed!
function StringDemo() {
  const { message, setMessage } = useContext(AppContext)
  return (
    <Box title="1. String" type="text">
      <p className="ctx-value">"{message}"</p>
      <input value={message} onChange={(e) => setMessage(e.target.value)} />
    </Box>
  )
}

export default StringDemo
