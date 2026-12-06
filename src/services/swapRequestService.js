import { database } from "@/app/firebase";
import {
	addDoc,
	collection,
	doc,
	getDocs,
	updateDoc,
	writeBatch,
} from "firebase/firestore";

export const addRequest = async (request) => {
	await addDoc(collection(database, "requests"), request);
};

export const getRequests = async () => {
	const response = await getDocs(collection(database, "requests"));
	return response.docs.map((req) => {
		return { id: req.id, ...req.data() };
	});
};

export const declineRequest = async (requestId) => {
	await updateDoc(doc(database, "requests", requestId), {
		status: "declined",
	});
};

export const acceptRequest = async (request) => {
	const allRequests = await getRequests();
	const swapBooks = [request.bookId, request.offeredBookId];
	const otherRequests = allRequests.filter(
		(req) =>
			req.id !== request.id &&
			req.status === "pending" &&
			(swapBooks.includes(req.bookId) || swapBooks.includes(req.offeredBookId)),
	);
	const batch = writeBatch(database);
	batch.update(doc(database, "requests", request.id), {
		status: "accepted",
	});
	batch.update(doc(database, "books", request.bookId), {
		available: false,
	});
	batch.update(doc(database, "books", request.offeredBookId), {
		available: false,
	});
	otherRequests.forEach((req) =>
		batch.update(doc(database, "requests", req.id), {
			status: "declined",
		}),
	);

	await batch.commit();
};
