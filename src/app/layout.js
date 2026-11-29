import { Geist, Geist_Mono } from "next/font/google";
import "bootstrap/dist/css/bootstrap.min.css";
import "./globals.css";
import AuthProvider from "./context/authContext";
import AuthGuard from "@/components/AuthGuard";
import Header from "@/components/Header";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata = {
	title: "BookSwap",
	description: "Swap books with other users",
};

export default function RootLayout({ children }) {
	return (
		<html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
			<body>
				<AuthProvider>
					<AuthGuard>
						<Header />
						{children}
					</AuthGuard>
				</AuthProvider>
			</body>
		</html>
	);
}
