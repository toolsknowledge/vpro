import { useState } from 'react'
import AppContext from './AppContext'

// STEP 2: Provider holds the data and shares it with ALL children
function AppProvider({ children }) {
  const [message, setMessage] = useState('Hello Students!')        // String
  const [count, setCount] = useState(0)                           // Integer
  const [isDark, setIsDark] = useState(false)                      // Boolean
  const [hobbies, setHobbies] = useState(['Reading', 'Cricket'])   // Array
  const [student, setStudent] = useState({                         // Object
    name: 'Ravi',
    course: 'React',
    age: 21,
  })

  // Everything inside this object is available to every child component
  const value = {
    message, setMessage,
    count, setCount,
    isDark, setIsDark,
    hobbies, setHobbies,
    student, setStudent,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export default AppProvider
