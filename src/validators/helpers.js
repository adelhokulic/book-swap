export const valueTrim = (value) => value.trim();

export const textValidator = {
	noDigit: (value) => !/\d/.test(value) || "Input cannot contain numbers",
};
