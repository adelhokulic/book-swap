import BookBrowser from "@/components/BookBrowser";
import { getBooks } from "@/services/bookService";

export const dynamic = "force-dynamic";

const Home = async () => {
	const allBooks = await getBooks();
	const availableBooks = allBooks.filter((book) => book.available === true);

	return <BookBrowser books={availableBooks} />;
};

export default Home;
