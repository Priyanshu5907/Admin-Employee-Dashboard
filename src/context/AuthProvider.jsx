import React, { createContext, useEffect, useState } from 'react'
import { getLocalStorageData, setLocalStorageData } from '../utils/localStorage'

export const AuthContext = createContext()

const AuthProvider = ({ children }) => {
  const [userData, setUserData] = useState(null)

  useEffect(() => {
    if (!localStorage.getItem('employees')) {
      setLocalStorageData()
    }
    const { employees } = getLocalStorageData()
    setUserData(employees)
  }, [])

  return (
    <div>
      <AuthContext.Provider value={[userData, setUserData]}>
        {children}
      </AuthContext.Provider>
    </div>
  )
}

export default AuthProvider
        