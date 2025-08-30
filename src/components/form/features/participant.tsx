import { createFieldMap } from "@tanstack/react-form";
import { COUNTRIES } from "@/data/countries";
import { withFieldGroup } from "../hooks/participant-form";
import { type Applicant, defaultApplicant } from "./applicant";

type Participant = Applicant & {
	school: string;
	levelOfStudy: string;
	countryOfResidence: string;
	linkedIn: string;
};

export const defaultParticipant: Participant = {
	...defaultApplicant,
	school: "",
	levelOfStudy: "",
	countryOfResidence: "",
	linkedIn: "",
};

export const participantFields = createFieldMap(defaultParticipant);

export const FieldGroupParticipantFields = withFieldGroup({
	defaultValues: defaultParticipant,
	render: function Render({ group }) {
		return (
			<>
				<group.AppField name="school">
					{(field) => <field.TextField label="School" />}
				</group.AppField>
				<group.AppField name="levelOfStudy">
					{(field) => <field.TextField label="Level of Study" />}
				</group.AppField>
				<group.AppField name="countryOfResidence">
					{(field) => (
						<field.ComboboxField
							items={COUNTRIES}
							placeholder="Search countries"
							label="Country of Residence"
						/>
					)}
				</group.AppField>
				<group.AppField name="linkedIn">
					{(field) => <field.TextField label="LinkedIn Link" />}
				</group.AppField>
			</>
		);
	},
});
