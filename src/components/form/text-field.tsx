import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface TextFieldProps {
	label: string;
}

const TextField = ({ label }: TextFieldProps) => {
	return (
		<div className="grid w-full max-w-sm items-center gap-3">
			<Label>{label}</Label>
			<Input type="text" />
		</div>
	);
};

export default TextField;
