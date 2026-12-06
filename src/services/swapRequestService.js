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

// TODO (dio 2): declineRequest(requestId) → updateDoc na doc(... "requests", requestId)
//   sa { status: "declined" }

// TODO (dio 2): acceptRequest(request) — dobićeš detaljne korake kad dođemo do toga
//   (zahtjev → "accepted", obje knjige → available: false, ostali pending zahtjevi
//    za te dvije knjige → "declined")
