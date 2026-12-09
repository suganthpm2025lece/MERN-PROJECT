import { createContext } from 'react'

const NameContext = createContext();
export const NameContextProvider = ({ children }) => {
    const data = " suganth";

  return (
    <NameContext.Provider value={data}>
        {children}
    </NameContext.Provider>
  )
}

export default NameContext
