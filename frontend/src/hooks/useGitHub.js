import { useContext } from "react";
import { GitHubContext } from "../context/GitHubContext";
export default function useGitHub() {
  return useContext(GitHubContext);
}
