import { createContext, useState } from "react";
export const GitHubContext = createContext(null);
export function GitHubProvider({ children }) {
  const [profile, setProfile] = useState(null),
    [repos, setRepos] = useState([]);
  return (
    <GitHubContext.Provider value={{ profile, setProfile, repos, setRepos }}>
      {children}
    </GitHubContext.Provider>
  );
}
