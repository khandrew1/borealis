import Combobox from "@/components/ui/combobox";
import { COUNTRIES } from "@/data/countries";

const Page = () => {
	return <Combobox placeholder="Select country..." items={COUNTRIES} />;
};

export default Page;
