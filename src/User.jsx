import { createContext, useState } from "react";
import Router from "./Router";

export const AppContext = createContext();

export default function App() {
    const [user, setUser] = useState({});

    return (
        <AppContext.Provider value={{ user, setUser }}>
            <Router />
        </AppContext.Provider>
    );
}