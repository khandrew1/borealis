import { createFormHook } from "@tanstack/react-form";
import { lazy } from "react";
import SubmitButton from "../submit-button";
import { fieldContext, formContext } from "./form-context";

const TextField = lazy(() => import("../../form/text-field"));
const ComboboxField = lazy(() => import("../../form/combobox-field"));

export const { useAppForm, withFieldGroup } = createFormHook({
	fieldComponents: {
		TextField,
		ComboboxField,
	},
	formComponents: {
		SubmitButton,
	},
	fieldContext,
	formContext,
});
