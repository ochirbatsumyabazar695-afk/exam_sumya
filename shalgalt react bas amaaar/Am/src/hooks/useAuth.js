import { useContext } from "react";
import { AuthContext } from "../context/AuthContextObject";

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth hook-ийг AuthProvider дотор ашиглана.");
  return context;
}
