import { createFormHook } from "@tanstack/react-form";
import { lazy } from "react";
import { fieldContext, formContext } from "./form-context";

const TextField = lazy(() => import("../../form/text-field"));

export const { withFieldGroup } = createFormHook({
	fieldComponents: {
		TextField,
	},
	formComponents: {},
	fieldContext,
	formContext,
});
