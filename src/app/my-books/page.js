"use client";

import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Button from "react-bootstrap/Button";
import Spinner from "react-bootstrap/Spinner";
import Alert from "react-bootstrap/Alert";
import BookCard from "@/components/BookCard";
import { useAuth } from "../context/authContext";
import { useEffect, useState } from "react";
import { getBooks } from "@/services/bookService";
import DeleteButton from "@/components/DeleteButton";

const MyBooks = () => {
	const { user } = useAuth();
	const [books, setBooks] = useState([]);
	const [isLoading, setIsLoading] = useState(true);
	const [errorMessage, setErrorMessage] = useState("");

	useEffect(() => {
		const loadData = async () => {
			try {
				const allBooks = await getBooks();
				const filteredBooks = allBooks.filter(
					(book) => book.owner === user.uid,
				);
				setBooks(filteredBooks);
				setErrorMessage("");
			} catch (error) {
				setErrorMessage("Could not load your books. Please try again.");
			}
			setIsLoading(false);
		};
		loadData();
	}, [user]);

	return (
		<Container as="main" className="page-main">
			<div className="section-head mt-0">
				<div>
					<h1 className="page-title mb-1">My Books</h1>
					<p className="section-subtitle">
						Books you offer for swapping. Edit or remove them anytime.
					</p>
				</div>
				<Button href="/book/add">+ Add Book</Button>
			</div>

			{isLoading && (
				<div className="loading-state">
					<Spinner animation="border" role="status" />
					<span>Loading your books...</span>
				</div>
			)}

			{errorMessage && <Alert variant="danger">{errorMessage}</Alert>}

			{books.length === 0 && !errorMessage && !isLoading && (
				<div className="empty-state">
					<p className="mb-3">You haven&apos;t added any books yet.</p>
					<Button href="/book/add" variant="outline-primary">
						Add your first book
					</Button>
				</div>
			)}
			{!isLoading && books.length > 0 && (
				<Row xs={1} sm={2} lg={3} className="g-4">
					{books.map((book) => {
						return (
							<Col key={book.id}>
								<BookCard book={book}>
									<Button
										href={`/book/${book.id}/edit`}
										variant="outline-primary"
										size="sm"
									>
										Edit
									</Button>
									<DeleteButton size="sm" bookId={book.id} />
								</BookCard>
							</Col>
						);
					})}
				</Row>
			)}
		</Container>
	);
};

export default MyBooks;
