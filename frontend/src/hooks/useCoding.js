import { useContext } from "react";
import { CodingContext } from "../context/CodingContext";
export default function useCoding() {
  return useContext(CodingContext);
}
