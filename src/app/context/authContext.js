"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { auth } from "../firebase";

const AuthContext = createContext({});
export const useAuth = () => useContext(AuthContext);

const AuthProvider = ({ children }) => {
	const [user, setUser] = useState(null);
	const [loggedIn, setLoggedIn] = useState(false);
	const [isLoading, setIsLoading] = useState(true);

	const setupInitialUser = (authUser) => {
		if (authUser) {
			setUser(authUser);
			setLoggedIn(true);
		} else {
			setUser(null);
			setLoggedIn(false);
		}
		setIsLoading(false);
	};

	useEffect(() => {
		return auth.onAuthStateChanged(setupInitialUser);
	}, []);
	return (
		<AuthContext.Provider value={{ user, loggedIn }}>
			{!isLoading && children}
		</AuthContext.Provider>
	);
};

export default AuthProvider;
