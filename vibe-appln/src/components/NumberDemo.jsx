import { useContext } from 'react'
import AppContext from '../context/AppContext'
import Box from './Box'

function NumberDemo() {
  const { count, setCount } = useContext(AppContext)
  return (
    <Box title="2. Integer" type="number">
      <p className="ctx-value">{count}</p>
      <button onClick={() => setCount(count - 1)}>- 1</button>
      <button onClick={() => setCount(count + 1)}>+ 1</button>
      <button onClick={() => setCount(0)}>Reset</button>
    </Box>
  )
}

export default NumberDemo
