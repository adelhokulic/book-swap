"use client";

import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";
import Spinner from "react-bootstrap/Spinner";
import DeleteButton from "./DeleteButton";
import { useAuth } from "@/app/context/authContext";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { getBooks } from "@/services/bookService";
import { addRequest, getRequests } from "@/services/swapRequestService";

const ProposeSwap = ({ book }) => {
	const { user } = useAuth();
	const [myBooks, setMyBooks] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [alreadyRequested, setAlreadyRequested] = useState(false);
	const [errorMessage, setErrorMessage] = useState("");
	const [successMessage, setSuccessMessage] = useState("");

	const {
		register,
		handleSubmit,
		formState: { errors, isSubmitting },
	} = useForm({ defaultValues: { offeredBookId: "" } });

	useEffect(() => {
		const loadData = async () => {
			try {
				const allBooks = await getBooks();
				const filteredBooks = allBooks.filter(
					(myBook) => myBook.owner === user.uid && myBook.available === true,
				);
				const allRequests = await getRequests();
				const hasRequested = allRequests.some(
					(request) =>
						book.id === request.bookId &&
						request.requesterId === user.uid &&
						request.status === "pending",
				);
				setMyBooks(filteredBooks);
				setAlreadyRequested(hasRequested);
			} catch (error) {
				setErrorMessage("Could not load your books. Please try again.");
			} finally {
				setIsLoading(false);
			}
		};
		loadData();
	}, [user]);

	const sendRequest = async (values) => {
		try {
			const findBook = myBooks.find(
				(myBook) => values.offeredBookId === myBook.id,
			);
			await addRequest({
				bookId: book.id,
				bookTitle: book.title,
				ownerId: book.owner,
				ownerEmail: book.ownerEmail,
				requesterId: user.uid,
				requesterEmail: user.email,
				offeredBookId: findBook.id,
				offeredBookTitle: findBook.title,
				status: "pending",
				createdAt: new Date().toISOString(),
			});
			setAlreadyRequested(true);
			setSuccessMessage("Request sent successfully");
		} catch (error) {
			setErrorMessage("Could not send the request. Please try again.");
		}
	};

	const isMyBook = book.owner === user.uid;
	const isUnavailable = !book.available;

	if (isMyBook) {
		return (
			<div className="swap-status">
				<p className="swap-status__text">This is your book.</p>
				<div className="d-flex gap-2">
					<Button variant="outline-primary" href={`/book/${book.id}/edit`}>
						Edit
					</Button>
					<DeleteButton bookId={book.id} />
				</div>
			</div>
		);
	}

	if (isUnavailable) {
		return (
			<div className="swap-status">
				<p className="swap-status__text">This book has already been swapped.</p>
			</div>
		);
	}

	if (isLoading) {
		return (
			<div className="swap-status swap-status--center">
				<Spinner animation="border" size="sm" role="status" />
				<span>Loading your books...</span>
			</div>
		);
	}

	if (alreadyRequested) {
		return (
			<div className="swap-status">
				{successMessage && <Alert variant="success">{successMessage}</Alert>}
				<p className="swap-status__text">
					You have already sent a swap request for this book.
				</p>

				<Button variant="outline-primary" href="/requests">
					View my requests
				</Button>
			</div>
		);
	}

	if (myBooks.length === 0) {
		return (
			<div className="swap-status">
				<p className="swap-status__text">
					You don&apos;t have any available books to offer yet.
				</p>
				<Button href="/book/add">+ Add a book</Button>
			</div>
		);
	}

	return (
		<Form onSubmit={handleSubmit(sendRequest)} noValidate className="swap-form">
			{errorMessage && <Alert variant="danger">{errorMessage}</Alert>}

			<Form.Group controlId="offeredBookId">
				<Form.Label>Your book</Form.Label>
				<Form.Select
					isInvalid={!!errors.offeredBookId}
					{...register("offeredBookId", {
						required: "Please choose a book to offer",
					})}
				>
					<option value="">Choose one of your books</option>
					{myBooks.map((myBook) => {
						return (
							<option key={myBook.id} value={myBook.id}>
								{myBook.title}
							</option>
						);
					})}
				</Form.Select>
				<Form.Control.Feedback type="invalid">
					{errors.offeredBookId?.message}
				</Form.Control.Feedback>
			</Form.Group>

			<Button type="submit" className="w-100" disabled={isSubmitting}>
				{isSubmitting ? "Sending..." : "Propose swap"}
			</Button>
		</Form>
	);
};

export default ProposeSwap;
