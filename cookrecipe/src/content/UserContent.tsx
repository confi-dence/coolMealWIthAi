import { createContext } from "react";
import { AuthContextType } from "./AuthProvider";

export const UserContent = createContext<AuthContextType | any>(null);
