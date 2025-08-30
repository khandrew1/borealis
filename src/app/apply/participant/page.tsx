import PartcipantForm from "@/components/form/participant-form";
import submitAction from "../actions";

const ApplyPage = () => {
	return <PartcipantForm serverAction={submitAction} />;
};

export default ApplyPage;
