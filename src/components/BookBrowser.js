"use client";

import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import InputGroup from "react-bootstrap/InputGroup";
import Button from "react-bootstrap/Button";
import BookCard from "./BookCard";
import { GENRES, CITIES } from "@/data";
import { useAuth } from "@/app/context/authContext";
import { useEffect, useState } from "react";

const BookBrowser = ({ books }) => {
	const { user } = useAuth();
	const [searchTerm, setSearchTerm] = useState("");
	const [genre, setGenre] = useState("");
	const [city, setCity] = useState("");
	const [delayedSearch, setDelayedSearch] = useState("");

	const visibleBooks = books.filter(
		(book) =>
			book.owner !== user.uid &&
			(genre === "" || book.genre === genre) &&
			(city === "" || book.city === city) &&
			book.title.toLowerCase().includes(delayedSearch.toLowerCase()),
	);
	const clearFilters = () => {
		setSearchTerm("");
		setGenre("");
		setCity("");
	};

	useEffect(() => {
		const timer = setTimeout(() => {
			setDelayedSearch(searchTerm.trim());
		}, 300);

		return () => clearTimeout(timer);
	}, [searchTerm]);

	return (
		<Container as="main" className="page-main">
			<section className="hero-card">
				<p className="hero-label">BookSwap</p>
				<h1 className="hero-title">Find your next read</h1>
				<p className="hero-text">
					Browse books offered by other readers and propose a swap with one of
					yours.
				</p>

				<Form onSubmit={(e) => e.preventDefault()} role="search">
					<InputGroup className="search-group">
						<InputGroup.Text aria-hidden="true">
							<svg
								width="18"
								height="18"
								viewBox="0 0 24 24"
								fill="none"
								stroke="currentColor"
								strokeWidth="2.2"
								strokeLinecap="round"
								strokeLinejoin="round"
							>
								<circle cx="11" cy="11" r="7" />
								<path d="m20 20-3.5-3.5" />
							</svg>
						</InputGroup.Text>
						<Form.Control
							value={searchTerm}
							onChange={(e) => setSearchTerm(e.target.value)}
							type="text"
							placeholder="Search by title..."
							aria-label="Search books by title"
						/>
					</InputGroup>
				</Form>
			</section>

			<div className="filter-bar">
				<Form.Group controlId="filter-genre" className="filter-bar__field">
					<Form.Label>Genre</Form.Label>
					<Form.Select value={genre} onChange={(e) => setGenre(e.target.value)}>
						<option value="">All genres</option>
						{GENRES.map((genre) => (
							<option key={genre} value={genre}>
								{genre}
							</option>
						))}
					</Form.Select>
				</Form.Group>

				<Form.Group controlId="filter-city" className="filter-bar__field">
					<Form.Label>City</Form.Label>
					<Form.Select value={city} onChange={(e) => setCity(e.target.value)}>
						<option value="">All cities</option>
						{CITIES.map((city) => (
							<option key={city} value={city}>
								{city}
							</option>
						))}
					</Form.Select>
				</Form.Group>
				<Button
					disabled={searchTerm.trim() === "" && city === "" && genre === ""}
					variant="outline-secondary"
					className="filter-bar__clear"
					onClick={() => clearFilters()}
				>
					Clear filters
				</Button>
			</div>

			<div className="section-head">
				<h2 className="section-title">Available books</h2>
				<span className="results-count">
					{visibleBooks.length} {visibleBooks.length === 1 ? "book" : "books"}
				</span>
			</div>

			{visibleBooks.length === 0 && (
				<p className="empty-state">
					No books match your filters. Try a different title, genre or city.
				</p>
			)}

			<Row xs={1} sm={2} lg={3} className="g-4">
				{visibleBooks.map((book) => {
					return (
						<Col key={book.id}>
							<BookCard book={book}>
								<Button size="sm" href={`/book/${book.id}`}>
									View Details
								</Button>
							</BookCard>
						</Col>
					);
				})}
			</Row>
		</Container>
	);
};

export default BookBrowser;
