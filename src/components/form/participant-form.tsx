"use client";

import { useTransform } from "@tanstack/react-form";
import { initialFormState, mergeForm } from "@tanstack/react-form/nextjs";
import { useActionState } from "react";
import {
	applicantFields,
	FieldGroupApplicantFields,
} from "./features/applicant";
import {
	defaultParticipant,
	FieldGroupParticipantFields,
	participantFields,
} from "./features/participant";
import { useAppForm } from "./hooks/participant-form";

interface FormProps {
	serverAction: (prevState: unknown, formData: FormData) => Promise<unknown>;
}

const ParticipantForm = ({ serverAction }: FormProps) => {
	const [state, action] = useActionState(serverAction, initialFormState);

	const form = useAppForm({
		defaultValues: defaultParticipant,
		onSubmit: ({ value }) => {
			console.log(value);
			console.log(JSON.stringify(value, null, 2));
		},
		// biome-ignore lint/style/noNonNullAssertion: ignoring because tanstack docs
		transform: useTransform((baseForm) => mergeForm(baseForm, state!), [state]),
	});

	return (
		<form
			action={action as never}
			onSubmit={() => form.handleSubmit()}
			className="h-full flex flex-col gap-y-10 items-center justify-center"
		>
			<FieldGroupApplicantFields form={form} fields={applicantFields} />
			<FieldGroupParticipantFields form={form} fields={participantFields} />
			<form.AppForm>
				<form.SubmitButton label="Submit" />
			</form.AppForm>
		</form>
	);
};

export default ParticipantForm;
