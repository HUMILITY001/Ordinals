import { createContext, useState, useContext } from "react";

const GlobalContext = createContext();

const alarm = {
  collectionId: "",
  targetFP: 0.001,
  condition: "Alert",
};
export function GlobalProvider({ children }) {
  const [collectionList, setCollectionList] = useState([]);
  const [newAlert, setNewAlert] = useState(alarm);
  const [notifications, setNotifications] = useState([]);


  const value = {
    collectionList,
    setCollectionList,
    newAlert,
    setNewAlert,
    notifications,
    setNotifications,
  };

  return (
    <GlobalContext.Provider value={value}>{children}</GlobalContext.Provider>
  );
}

export function useGlobal() {
  const context = useContext(GlobalContext);
  if (!context) {
    throw new Error("useGlobal must be used within GlobalProvider");
  }
  return context;
}
