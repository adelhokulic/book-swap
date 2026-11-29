import { database } from "@/app/firebase";
import { doc, setDoc } from "firebase/firestore";

export const createUserProfile = async (id, name, city) => {
	await setDoc(doc(database, "users", id), {
		id: id,
		name: name,
		city: city,
	});
};
