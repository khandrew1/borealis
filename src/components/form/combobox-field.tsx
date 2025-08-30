import Combobox from "../ui/combobox";
import { Label } from "../ui/label";
import { useFieldContext } from "./hooks/form-context";

interface ComboboxFieldProps {
	label: string;
	placeholder: string;
	items: Array<string>;
}

const ComboboxField = ({ label, placeholder, items }: ComboboxFieldProps) => {
	const field = useFieldContext<string>();
	return (
		<div className="grid w-full max-w-sm items-center gap-3">
			<Label>{label}</Label>
			<Combobox
				value={field.state.value}
				setValue={field.setValue}
				items={items}
				placeholder={placeholder}
			/>
		</div>
	);
};

export default ComboboxField;
