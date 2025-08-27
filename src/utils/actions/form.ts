"use server";

import {
	ServerValidateError,
	createServerValidate,
} from "@tanstack/react-form/nextjs";
import { formOpts } from "../form";

const serverValidate = createServerValidate({
	...formOpts,
	onServerValidate: (/* { value } */) => {
		// Sever validation logic
	},
});

const submitAction = async (prev: unknown, formData: FormData) => {
	try {
		const validatedData = await serverValidate(formData);
		console.log("validatedData", validatedData);
		// Use ORM to update database with application
	} catch (e) {
		if (e instanceof ServerValidateError) {
			return e.formState;
		}

		throw e;
	}
};

export default submitAction;
