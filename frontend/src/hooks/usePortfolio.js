import { useContext } from "react";
import { PortfolioContext } from "../context/PortfolioContext";
export default function usePortfolio() {
  return useContext(PortfolioContext);
}
