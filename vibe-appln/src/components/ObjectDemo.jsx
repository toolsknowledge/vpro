import { useContext } from 'react'
import AppContext from '../context/AppContext'
import Box from './Box'

function ObjectDemo() {
  const { student, setStudent } = useContext(AppContext)

  // Copy the old object (...student) and change only one field
  const update = (field, value) => setStudent({ ...student, [field]: value })

  return (
    <Box title="5. Object" type="{ key: value }">
      <p className="ctx-value">
        {student.name} - {student.course} - {student.age} yrs
      </p>
      <input value={student.name} onChange={(e) => update('name', e.target.value)} />
      <input value={student.course} onChange={(e) => update('course', e.target.value)} />
      <input
        type="number"
        value={student.age}
        onChange={(e) => update('age', Number(e.target.value))}
      />
    </Box>
  )
}

export default ObjectDemo
