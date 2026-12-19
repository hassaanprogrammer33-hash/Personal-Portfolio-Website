import React, { useState, createContext, useContext } from "react";

export const Contex = createContext();
const AppProvider = ({ children }) => {
const [toggle, setToggle] = useState(false);
 
  return (
    <Contex.Provider value={{toggle,setToggle}}>
      {children}
    </Contex.Provider>
  );
};

export const UseGlobal = () => {
 return useContext(Contex);
};

export default AppProvider;
