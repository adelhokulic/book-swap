"use client";

import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import { GENRES, CONDITIONS } from "@/data";
import { useForm } from "react-hook-form";
import { useAuth } from "@/app/context/authContext";
import { useState } from "react";
import { getUserProfile } from "@/services/userService";
import { addBook, updateBook } from "@/services/bookService";
import { textValidator } from "@/validators/helpers";

const BookForm = ({ book }) => {
	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm({
		mode: "onBlur",
		defaultValues: book
			? book
			: { title: "", author: "", genre: "", condition: "", description: "" },
	});
	const { user } = useAuth();
	const [errorMessage, setErrorMessage] = useState("");

	const saveBook = async (values) => {
		try {
			if (book) {
				await updateBook(book.id, {
					title: values.title,
					author: values.author,
					genre: values.genre,
					condition: values.condition,
					description: values.description,
				});
			} else {
				const userProfile = await getUserProfile(user.uid);
				if (!userProfile) {
					setErrorMessage("Could not load your profile. Please log in again.");
					return;
				}
				await addBook({
					...values,
					owner: user.uid,
					ownerEmail: user.email,
					city: userProfile.city,
					available: true,
				});
			}
			window.location.href = "/my-books";
		} catch (error) {
			setErrorMessage("Could not save the book. Please try again.");
		}
	};

	if (book && book.owner !== user.uid) {
		return (
			<div className="form-card">
				<Alert variant="warning" className="mb-3">
					You can only edit your own books.
				</Alert>
				<Button variant="outline-primary" href="/my-books">
					Go to My Books
				</Button>
			</div>
		);
	}

	return (
		<Form
			onSubmit={handleSubmit(saveBook)}
			noValidate
			className="form-card d-flex flex-column gap-3"
		>
			<Row className="g-3">
				<Col md={6}>
					<Form.Group controlId="title">
						<Form.Label>Title</Form.Label>
						<Form.Control
							{...register("title", {
								required: "Title is required",
								setValueAs: (value) => value.trim(),
							})}
							isInvalid={!!errors.title}
							type="text"
							placeholder="e.g. The Hobbit"
						/>
						<Form.Control.Feedback type="invalid">
							{errors.title?.message}
						</Form.Control.Feedback>
					</Form.Group>
				</Col>

				<Col md={6}>
					<Form.Group controlId="author">
						<Form.Label>Author</Form.Label>
						<Form.Control
							{...register("author", {
								required: "Author is required",
								setValueAs: (value) => value.trim(),
								validate: textValidator,
							})}
							isInvalid={!!errors.author}
							type="text"
							placeholder="e.g. J.R.R. Tolkien"
						/>
						<Form.Control.Feedback type="invalid">
							{errors.author?.message}
						</Form.Control.Feedback>
					</Form.Group>
				</Col>

				<Col md={6}>
					<Form.Group controlId="genre">
						<Form.Label>Genre</Form.Label>
						<Form.Select
							{...register("genre", { required: "Genre is required" })}
							isInvalid={!!errors.genre}
						>
							<option value="" disabled>
								Select a genre
							</option>
							{GENRES.map((genre) => (
								<option key={genre} value={genre}>
									{genre}
								</option>
							))}
						</Form.Select>
						<Form.Control.Feedback type="invalid">
							{errors.genre?.message}
						</Form.Control.Feedback>
					</Form.Group>
				</Col>

				<Col md={6}>
					<Form.Group controlId="condition">
						<Form.Label>Condition</Form.Label>
						<Form.Select
							{...register("condition", { required: "Condition is required" })}
							isInvalid={!!errors.condition}
						>
							<option value="" disabled>
								Select a condition
							</option>
							{CONDITIONS.map((condition) => (
								<option key={condition} value={condition}>
									{condition}
								</option>
							))}
						</Form.Select>
						<Form.Control.Feedback type="invalid">
							{errors.condition?.message}
						</Form.Control.Feedback>
					</Form.Group>
				</Col>

				<Col xs={12}>
					<Form.Group controlId="description">
						<Form.Label>Description</Form.Label>
						<Form.Control
							{...register("description", {
								required: "Description is required",
								minLength: {
									value: 10,
									message: "Description must contain at least 10 characters",
								},
							})}
							isInvalid={!!errors.description}
							as="textarea"
							rows={4}
							placeholder="A few words about the book and its condition..."
						/>
						<Form.Control.Feedback type="invalid">
							{errors.description?.message}
						</Form.Control.Feedback>
					</Form.Group>
				</Col>
			</Row>

			{errorMessage && (
				<Alert variant="danger" className="mb-0">
					{errorMessage}
				</Alert>
			)}

			<Button disabled={isSubmitting} type="submit" size="lg">
				{isSubmitting ? "Saving..." : book ? "Save Changes" : "Add Book"}
			</Button>
		</Form>
	);
};

export default BookForm;
