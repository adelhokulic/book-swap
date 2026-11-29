import { database } from "@/app/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

export const createUserProfile = async (id, name, city) => {
	await setDoc(doc(database, "users", id), {
		id: id,
		name: name,
		city: city,
	});
};

export const getUserProfile = async (id) => {
	const response = doc(database, "users", id);
	const responseData = await getDoc(response);
	if (!responseData.exists()) {
		return false;
	}
	return {
		id: responseData.id,
		...responseData.data(),
	};
};
