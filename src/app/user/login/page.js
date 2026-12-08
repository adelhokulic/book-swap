"use client";

import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/app/firebase";
import { emailValidator } from "@/validators/formValidators";

const LoginUser = () => {
	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm({ mode: "onBlur" });
	const [errorMessage, setErrorMessage] = useState("");

	const loginUser = async (values) => {
		try {
			await signInWithEmailAndPassword(auth, values.email, values.password);
			window.location.href = "/";
		} catch (error) {
			switch (error.code) {
				case "auth/invalid-credential":
					setErrorMessage("Wrong email or password.");
					break;
				case "auth/too-many-requests":
					setErrorMessage("Too many attempts. Please try again later.");
					break;
				case "auth/network-request-failed":
					setErrorMessage(
						"Network error. Check your connection and try again.",
					);
					break;
				default:
					setErrorMessage("Something went wrong. Please try again.");
			}
		}
	};
	return (
		<main className="auth-page">
			<div className="auth-card form-card">
				<span className="auth-logo">
					BookSwap<span className="brand-dot">.</span>
				</span>
				<h1 className="page-title">Login</h1>
				<p className="auth-subtitle">Welcome back. Log in to swap books.</p>

				<div className="demo-account">
					<span className="demo-account__title">Just looking around?</span>
					<span>Use the demo account:</span>
					<dl className="demo-account__list">
						<div>
							<dt>Email</dt>
							<dd>user@user.com</dd>
						</div>
						<div>
							<dt>Password</dt>
							<dd>user123</dd>
						</div>
					</dl>
				</div>

				<Form
					onSubmit={handleSubmit(loginUser)}
					noValidate
					className="d-flex flex-column gap-3"
				>
					<Form.Group controlId="email">
						<Form.Label>Email</Form.Label>
						<Form.Control
							isInvalid={!!errors.email}
							{...register("email", emailValidator)}
							type="email"
							placeholder="name@example.com"
						/>
						<Form.Control.Feedback type="invalid">
							{errors.email?.message}
						</Form.Control.Feedback>
					</Form.Group>

					<Form.Group controlId="password">
						<Form.Label>Password</Form.Label>
						<Form.Control
							isInvalid={!!errors.password}
							{...register("password", { required: "Password is required" })}
							type="password"
							placeholder="Your password"
						/>
						<Form.Control.Feedback type="invalid">
							{errors.password?.message}
						</Form.Control.Feedback>
					</Form.Group>

					{errorMessage && (
						<Alert variant="danger" className="mb-0">
							{errorMessage}
						</Alert>
					)}

					<Button disabled={isSubmitting} type="submit" size="lg">
						Log in
					</Button>
				</Form>

				<a href="/user/register" className="auth-switch">
					Don't have an account? Register
				</a>
			</div>
		</main>
	);
};

export default LoginUser;
