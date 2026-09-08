import { Children, createContext, ReactNode, useContext, useState } from "react";


type Theme = "red" | "blue" | "light";

type themecontext = {
  theme: Theme;
  changefunction: () => void;
};

export const Themecounter =
  createContext<themecontext | undefined>(undefined);

type props = {
  children: ReactNode;
};

export const Themeprovider1 = ({ children }: props) => {

  const [color, setcolor] = useState<Theme>("red");

  const changefunction = () => {
    setcolor((prev) => {

      if (prev === "light") {
        return "red";
      } 
      else if (prev === "red") {
        return "blue";
      } 
      else {
        return "light";
      }

    });
  };

  return (
    <Themecounter.Provider
      value={{theme:color, changefunction}}
    >
      {children}
    </Themecounter.Provider>
  );
};

export const usetheme1 = () => {

  const context = useContext(Themecounter);

  if (!context) {
    throw new Error("useTheme1 must be used inside Themeprovider1");
  }

  return context;
};