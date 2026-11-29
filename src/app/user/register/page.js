"use client";

import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";
import { CITIES } from "@/data";
import { useForm } from "react-hook-form";
import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import {
	emailValidator,
	nameValidator,
	passwordValidator,
} from "@/validators/formValidators";
import { createUserProfile } from "@/services/userService";
import { auth } from "@/app/firebase";

const RegisterUser = () => {
	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm({ mode: "onBlur" });
	const [errorMessage, setErrorMessage] = useState("");

	const registerUser = async (values) => {
		try {
			const userData = await createUserWithEmailAndPassword(
				auth,
				values.email,
				values.password,
			);
			await createUserProfile(userData.user.uid, values.name, values.city);
			window.location.href = "/";
		} catch (error) {
			switch (error.code) {
				case "auth/email-already-in-use":
					setErrorMessage("An account with this email already exists.");
					break;
				case "auth/invalid-email":
					setErrorMessage("Please enter a valid email address.");
					break;
				case "auth/weak-password":
					setErrorMessage("Password must be at least 6 characters long.");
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
				<h1 className="page-title">Register</h1>
				<p className="auth-subtitle">
					Create an account and start swapping books.
				</p>

				<Form
					onSubmit={handleSubmit(registerUser)}
					noValidate
					className="d-flex flex-column gap-3"
				>
					<Form.Group controlId="name">
						<Form.Label>Name</Form.Label>
						<Form.Control
							isInvalid={!!errors.name}
							{...register("name", nameValidator)}
							type="text"
							placeholder="e.g. John"
						/>
						<Form.Control.Feedback type="invalid">
							{errors.name?.message}
						</Form.Control.Feedback>
					</Form.Group>

					<Form.Group controlId="city">
						<Form.Label>City</Form.Label>
						<Form.Select
							isInvalid={!!errors.city}
							{...register("city", { required: "City is required" })}
							defaultValue=""
						>
							<option value="" disabled>
								Select a city
							</option>
							{CITIES.map((city) => (
								<option key={city} value={city}>
									{city}
								</option>
							))}
						</Form.Select>
						<Form.Control.Feedback type="invalid">
							{errors.city?.message}
						</Form.Control.Feedback>
					</Form.Group>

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
							{...register("password", passwordValidator)}
							type="password"
							placeholder="At least 6 characters"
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
						Sign up
					</Button>
				</Form>

				<a href="/user/login" className="auth-switch">
					Already have an account? Log in
				</a>
			</div>
		</main>
	);
};

export default RegisterUser;
