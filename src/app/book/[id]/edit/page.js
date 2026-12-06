import BookForm from "@/components/BookForm";
import { getBook } from "@/services/bookService";
import Container from "react-bootstrap/Container";

export const dynamic = "force-dynamic";

const EditBookPage = async ({ params }) => {
	const { id } = await params;
	const book = await getBook(id);

	if (!book) {
		return <h1 className="not-found">This book doesn&apos;t exist</h1>;
	}

	return (
		<Container as="main" className="page-main form-page">
			<a href="/my-books" className="back-link">
				← Back To My Books
			</a>
			<h1 className="page-title">Edit Book</h1>
			<BookForm book={book} />
		</Container>
	);
};

export default EditBookPage;
