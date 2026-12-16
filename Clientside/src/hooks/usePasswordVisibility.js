import { useState } from 'react'

function usePasswordVisibility() {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false)

  const togglePasswordVisibility = () => {
    setIsPasswordVisible((visible) => !visible)
  }

  return { isPasswordVisible, togglePasswordVisibility }
}

export default usePasswordVisibility
