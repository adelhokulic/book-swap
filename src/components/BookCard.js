import Card from "react-bootstrap/Card";
import CardBody from "react-bootstrap/CardBody";
import CardTitle from "react-bootstrap/CardTitle";
import Badge from "react-bootstrap/Badge";

const BookCard = ({ book, children }) => {
	return (
		<Card className="book-card">
			<CardBody className="d-flex flex-column gap-3 p-4">
				<div className="d-flex align-items-start justify-content-between gap-2">
					<span className="book-card__genre">{book.genre}</span>
					<Badge bg={book.available ? "success" : "secondary"} pill>
						{book.available ? "Available" : "Swapped"}
					</Badge>
				</div>

				<div>
					<CardTitle as="h2" className="book-card__title">
						{book.title}
					</CardTitle>
					<p className="book-card__author">{book.author}</p>
				</div>

				<p className="book-card__description">{book.description}</p>

				<ul className="book-card__meta">
					<li>
						<span className="book-card__meta-label">Condition</span>
						{book.condition}
					</li>
					<li>
						<span className="book-card__meta-label">City</span>
						{book.city}
					</li>
				</ul>

				<div className="book-card__actions">{children}</div>
			</CardBody>
		</Card>
	);
};

export default BookCard;
