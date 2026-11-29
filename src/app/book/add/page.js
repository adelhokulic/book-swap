import BookForm from "@/components/BookForm";
import Container from "react-bootstrap/Container";

const AddBookPage = () => {
	return (
		<Container as="main" className="page-main form-page">
			<a href="/my-books" className="back-link">
				← Back To Books
			</a>
			<h1 className="page-title">Add Book</h1>
			<BookForm />
		</Container>
	);
};
export default AddBookPage;
