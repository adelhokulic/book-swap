import { database } from "@/app/firebase";
import { addDoc, collection, getDocs } from "firebase/firestore";

export const addRequest = async (request) => {
	await addDoc(collection(database, "requests"), request);
};

export const getRequests = async () => {
	const response = await getDocs(collection(database, "requests"));
	return response.docs.map((req) => {
		return { id: req.id, ...req.data() };
	});
};
