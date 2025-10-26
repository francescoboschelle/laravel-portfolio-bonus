import axios from "axios";
import { createContext, useEffect, useState } from "react";

const GlobalContext = createContext();

function GlobalProvider({ children }) {
  const [projects, setProjects] = useState([]);

  function fetchProjects() {
    axios
      .get(`${import.meta.env.VITE_APP_URL}/projects`)
      .then((response) => {
        setProjects(response.data.data);
      })
      .catch((error) => {
        console.error("Error fetching projects:", error);
      });
  }

  useEffect(() => {
    fetchProjects();
  }, []);

  return (
    <GlobalContext.Provider value={projects}>{children}</GlobalContext.Provider>
  );
}

export { GlobalContext, GlobalProvider };
