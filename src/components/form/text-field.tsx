import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useFieldContext } from "./hooks/form-context";

interface TextFieldProps {
	label: string;
}

const TextField = ({ label }: TextFieldProps) => {
	const field = useFieldContext<string>();
	return (
		<div className="grid w-full max-w-sm items-center gap-3">
			<Label>{label}</Label>
			<Input
				name={field.name}
				type="text"
				value={field.state.value}
				onChange={(e) => field.handleChange(e.target.value)}
			/>
		</div>
	);
};

export default TextField;
