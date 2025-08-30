import { createFieldMap } from "@tanstack/react-form";
import { withFieldGroup } from "../hooks/applicant-form";

export type Applicant = {
	firstName: string;
	lastName: string;
	age: number;
	phoneNumber: string;
	email: string;
};

export const defaultApplicant: Applicant = {
	firstName: "",
	lastName: "",
	age: 13,
	phoneNumber: "",
	email: "",
};

export const applicantFields = createFieldMap(defaultApplicant);

export const FieldGroupApplicantFields = withFieldGroup({
	defaultValues: defaultApplicant,
	render: function Render({ group }) {
		return (
			<>
				<group.AppField name="firstName">
					{(field) => <field.TextField label="First Name" />}
				</group.AppField>
				<group.AppField name="lastName">
					{(field) => <field.TextField label="Last Name" />}
				</group.AppField>
				<group.AppField name="email">
					{(field) => <field.TextField label="Email" />}
				</group.AppField>
				<group.AppField name="phoneNumber">
					{(field) => <field.TextField label="Phone Number" />}
				</group.AppField>
				<group.AppField name="age">
					{(field) => <field.TextField label="Age" />}
				</group.AppField>
			</>
		);
	},
});
