import { database } from "@/app/firebase";
import {
	addDoc,
	collection,
	doc,
	getDoc,
	getDocs,
	onSnapshot,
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

export const getRequest = async (requestId) => {
	const response = doc(database, "requests", requestId);
	const responseData = await getDoc(response);
	if (!responseData.exists()) {
		return false;
	}
	return {
		id: responseData.id,
		...responseData.data(),
	};
};

export const addMessage = async (requestId, message) => {
	const response = collection(database, "requests", requestId, "messages");
	await addDoc(response, message);
};

export const listenToMessages = (requestId, callback) => {
	const data = onSnapshot(
		collection(database, "requests", requestId, "messages"),
		(snapshot) => {
			const messages = snapshot.docs.map((req) => {
				return { id: req.id, ...req.data() };
			});
			callback(messages);
		},
	);
	return data;
};
