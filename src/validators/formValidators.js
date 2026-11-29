import { textValidator, valueTrim } from "./helpers";

export const nameValidator = {
	setValueAs: valueTrim,
	required: "Name is required",
	validate: textValidator,
};

export const emailValidator = {
	setValueAs: valueTrim,
	required: "E-mail is required",
	pattern: {
		value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
		message: "Please enter a valid email address",
	},
};

export const passwordValidator = {
	required: "Password is required",
	minLength: {
		value: 6,
		message: "Password must contain at least 6 characters",
	},
};
