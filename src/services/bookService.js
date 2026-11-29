import { database } from "@/app/firebase";
import {
	addDoc,
	collection,
	deleteDoc,
	doc,
	getDocs,
} from "firebase/firestore";

export const addBook = async (book) =>
	await addDoc(collection(database, "books"), book);

export const getBooks = async () => {
	const response = await getDocs(collection(database, "books"));
	return response.docs.map((book) => {
		return {
			id: book.id,
			...book.data(),
		};
	});
};

export const deleteBook = async (bookId) => {
	const response = doc(database, "books", bookId);
	await deleteDoc(response);
};
