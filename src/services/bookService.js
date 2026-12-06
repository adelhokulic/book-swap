import { database } from "@/app/firebase";
import {
	addDoc,
	collection,
	deleteDoc,
	doc,
	getDoc,
	getDocs,
	updateDoc,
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

export const getBook = async (bookId) => {
	const response = doc(database, "books", bookId);
	const responseData = await getDoc(response);
	if (!responseData.exists()) {
		return false;
	}
	return {
		id: responseData.id,
		...responseData.data(),
	};
};
export const updateBook = async (bookId, updatedFields) => {
	await updateDoc(doc(database, "books", bookId), updatedFields);
};
