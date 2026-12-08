"use client";

import { deleteBook } from "@/services/bookService";
import Button from "react-bootstrap/Button";

const DeleteButton = ({ size, bookId }) => {
	const handleDelete = async () => {
		const areYouSure = window.confirm(
			"Are you sure you want to delete this book?",
		);
		if (!areYouSure) {
			return;
		}
		try {
			await deleteBook(bookId);
			window.location.reload();
		} catch (error) {
			window.alert("Could not delete the book. Please try again.");
		}
	};
	return (
		<Button
			size={size}
			variant="outline-danger"
			type="button"
			onClick={() => handleDelete()}
		>
			Delete
		</Button>
	);
};

export default DeleteButton;
