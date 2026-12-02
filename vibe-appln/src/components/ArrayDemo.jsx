import { useContext, useState } from 'react'
import AppContext from '../context/AppContext'
import Box from './Box'

function ArrayDemo() {
  const { hobbies, setHobbies } = useContext(AppContext)
  const [newHobby, setNewHobby] = useState('')

  const addHobby = () => {
    if (!newHobby.trim()) return
    setHobbies([...hobbies, newHobby.trim()]) // copy old items + add new one
    setNewHobby('')
  }

  const removeHobby = (index) => {
    setHobbies(hobbies.filter((_, i) => i !== index))
  }

  return (
    <Box title="4. Array" type="list">
      <ul>
        {hobbies.map((h, i) => (
          <li key={i}>
            {h} <button className="ctx-small" onClick={() => removeHobby(i)}>x</button>
          </li>
        ))}
      </ul>
      <input
        value={newHobby}
        placeholder="New hobby"
        onChange={(e) => setNewHobby(e.target.value)}
        onKeyDown={(e) => e.key === 'Enter' && addHobby()}
      />
      <button onClick={addHobby}>Add</button>
    </Box>
  )
}

export default ArrayDemo
