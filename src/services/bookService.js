import { database } from "@/app/firebase";
import { addDoc, collection } from "firebase/firestore";

export const addBook = async(book) => await addDoc(collection(database, "books"), book);
