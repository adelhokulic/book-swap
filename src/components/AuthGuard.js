"use client";

import { useAuth } from "@/app/context/authContext";
import { useEffect } from "react";

const AuthGuard = ({ children }) => {
	const { loggedIn } = useAuth();
	const path = window.location.pathname;
	const isPagePublic = path === "/user/login" || path === "/user/register";
	useEffect(() => {
		if (loggedIn && isPagePublic) {
			window.location.href = "/";
		}
		if (!loggedIn && !isPagePublic) {
			window.location.href = "/user/login";
		}
	}, [loggedIn]);
	if (loggedIn && isPagePublic) {
		return null;
	}
	if (!loggedIn && !isPagePublic) {
		return null;
	}
	return children;
};

export default AuthGuard;
