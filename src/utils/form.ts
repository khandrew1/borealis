import { formOptions } from "@tanstack/react-form/nextjs";

interface User {
	firstName: string;
	lastName: string;
	age: number;
	phoneNumber: string;
	email: string;
	country: string;
	linkedIn: string;
}

const defaultUser: User = {
	firstName: "",
	lastName: "",
	age: 0,
	phoneNumber: "",
	email: "",
	country: "",
	linkedIn: "",
};

export const formOpts = formOptions({
	defaultValues: defaultUser,
});
