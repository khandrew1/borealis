"use client";

import { createFormHook, createFormHookContexts } from "@tanstack/react-form";
import SubmitButton from "@/components/form/submit-button";
import TextField from "@/components/form/text-field";
import { formOpts } from "@/utils/form";

const { fieldContext, formContext } = createFormHookContexts();

const { useAppForm } = createFormHook({
	fieldComponents: {
		TextField,
	},
	formComponents: {
		SubmitButton,
	},
	fieldContext,
	formContext,
});

const Form = () => {
	const form = useAppForm({
		...formOpts,
		onSubmit: ({ value }) => {
			console.log(JSON.stringify(value, null, 2));
		},
	});

	return (
		<div className="h-full flex items-center justify-center">
			<form
				className="h-full flex flex-col border-4 border-red-500 w-1/2 justify-center items-center"
				onSubmit={(e) => {
					e.preventDefault();
					form.handleSubmit();
				}}
			>
				<h1>Apply Here!</h1>
				<form.AppField
					name="firstName"
					children={(field) => <field.TextField label="First Name" />}
				/>
			</form>
		</div>
	);
};

export default Form;
