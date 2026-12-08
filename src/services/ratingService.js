import { database } from "@/app/firebase";
import { collection, doc, getDocs, setDoc } from "firebase/firestore";

export const addRating = async (rating) => {
	await setDoc(
		doc(database, "ratings", `${rating.requestId}_${rating.raterId}`),
		rating,
	);
};

export const getRatings = async () => {
	const response = await getDocs(collection(database, "ratings"));
	return response.docs.map((rating) => {
		return {
			id: rating.id,
			...rating.data(),
		};
	});
};
