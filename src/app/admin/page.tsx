"use client";

import { redirect } from "next/navigation";
import { signOut } from "@/utils/auth-client";
import { Button } from "@/components/ui/button";

const AdminPage = () => {
	const handleSignOut = async () => {
		await signOut({
			fetchOptions: {
				onSuccess: () => {
					redirect("/");
				},
			},
		});
	};

	return (
		<div className="flex flex-col gap-y-3 pl-3">
			<p>Admin Page</p>
			<Button onClick={handleSignOut} className="w-fit">
				Sign Out
			</Button>
		</div>
	);
};

export default AdminPage;
