"use server";

import {
	createServerValidate,
	ServerValidateError,
} from "@tanstack/react-form/nextjs";

const serverValidate = createServerValidate({
	onServerValidate: ({ value }) => {
		console.log(JSON.stringify(value, null, 2));
	},
});

const submitAction = async (prev: unknown, formData: FormData) => {
	try {
		console.log("formData", formData);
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
