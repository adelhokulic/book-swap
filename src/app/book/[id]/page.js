import { getBook } from "@/services/bookService";
import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Badge from "react-bootstrap/Badge";
import ProposeSwap from "@/components/ProposeSwap";
import { getRatings } from "@/services/ratingService";
export const dynamic = "force-dynamic";

const SingleBookPage = async ({ params }) => {
	const { id } = await params;
	const book = await getBook(id);
	if (!book) {
		return <h1 className="not-found">This book doesn&apos;t exist</h1>;
	}
	const allRatings = await getRatings();
	const filteredRatings = allRatings.filter(
		(rating) => book.owner === rating.ratedUserId,
	);
	const totalStars = filteredRatings.reduce(
		(sum, rating) => sum + rating.stars,
		0,
	);
	const ownerRating =
		filteredRatings.length > 0
			? (totalStars / filteredRatings.length).toFixed(1)
			: 0;

	return (
		<Container as="main" className="page-main">
			<a href="/" className="back-link">
				← Back To Books
			</a>

			<Row className="g-4 g-lg-5 align-items-start">
				<Col lg={7}>
					<article className="book-detail">
						<div className="d-flex flex-wrap align-items-center gap-2">
							<span className="book-card__genre">{book.genre}</span>
							<Badge bg={book.available ? "success" : "secondary"} pill>
								{book.available ? "Available" : "Swapped"}
							</Badge>
						</div>

						<div>
							<h1 className="book-detail__title">{book.title}</h1>
							<p className="book-detail__author">{book.author}</p>
						</div>

						<p className="book-detail__description">{book.description}</p>

						<dl className="book-detail__meta">
							<div>
								<dt>Condition</dt>
								<dd>{book.condition}</dd>
							</div>
							<div>
								<dt>City</dt>
								<dd>{book.city}</dd>
							</div>
							<div>
								<dt>Offered by</dt>
								<dd>{book.ownerEmail}</dd>
								<dd>
									<span className="owner-rating">
										{filteredRatings.length > 0
											? `★ ${ownerRating} (${filteredRatings.length} ${filteredRatings.length === 1 ? "rating" : "ratings"})`
											: "No ratings yet"}
									</span>
								</dd>
							</div>
						</dl>
					</article>
				</Col>

				<Col lg={5}>
					<aside className="swap-panel">
						<h2 className="swap-panel__title">Propose a swap</h2>
						<p className="swap-panel__text">
							Offer one of your books in exchange for this one.
						</p>
						<ProposeSwap book={book} />
					</aside>
				</Col>
			</Row>
		</Container>
	);
};

export default SingleBookPage;
