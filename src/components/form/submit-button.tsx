import { Button } from "@/components/ui/button";
import { useFormContext } from "./hooks/form-context";

interface SubmitButtonProps {
	label: string;
}

const SubmitButton = ({ label }: SubmitButtonProps) => {
	const form = useFormContext();
	return (
		<form.Subscribe
			selector={(formState) => [formState.canSubmit, formState.isSubmitting]}
		>
			{([canSubmit, isSubmitting]) => (
				<Button type="submit" disabled={!canSubmit}>
					{isSubmitting ? "..." : label}
				</Button>
			)}
		</form.Subscribe>
	);
};

export default SubmitButton;
