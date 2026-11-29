"use client";

import Navbar from "react-bootstrap/Navbar";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Button from "react-bootstrap/Button";
import { useAuth } from "@/app/context/authContext";
import { signOut } from "firebase/auth";
import { auth } from "@/app/firebase";

const Header = () => {
	const { user, loggedIn } = useAuth();
	const logout = async () => await signOut(auth);
	return (
		loggedIn && (
			<Navbar expand="lg" sticky="top" className="app-navbar py-3">
				<Container>
					<Navbar.Brand href="/">
						BookSwap<span className="brand-dot">.</span>
					</Navbar.Brand>

					<Navbar.Toggle aria-controls="main-nav" />

					<Navbar.Collapse id="main-nav">
						<Nav className="me-auto gap-lg-1">
							<Nav.Link href="/">Browse</Nav.Link>
							<Nav.Link href="/my-books">My Books</Nav.Link>
							<Nav.Link href="/requests">Requests</Nav.Link>
						</Nav>

						<div className="user-info d-flex align-items-center gap-2 gap-lg-3 mt-3 mt-lg-0 pb-2 pb-lg-0">
							<Button href="/book/add" size="sm">
								+ Add Book
							</Button>

							<span className="user-avatar" aria-hidden="true">
								{user.email.charAt(0)}
							</span>
							<span className="user-email">{user.email}</span>

							<Button
								onClick={() => logout()}
								variant="outline-secondary"
								size="sm"
								type="button"
							>
								Logout
							</Button>
						</div>
					</Navbar.Collapse>
				</Container>
			</Navbar>
		)
	);
};

export default Header;
