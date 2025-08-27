"use client";

import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { signIn } from "@/utils/auth-client";

const Home = () => {
	const handleSignIn = async () => {
		await signIn.social({
			provider: "google",
			callbackURL: "/admin",
		});
	};

	return (
		<div className="flex h-full justify-center items-center">
			<Card>
				<CardHeader>
					<CardTitle>Log in to Borealis</CardTitle>
				</CardHeader>
				<CardContent className="text-center">
					<Button onClick={handleSignIn}>Sign in with Google</Button>
				</CardContent>
				<CardFooter>
					<CardDescription>Redirects to Admin Dashboard</CardDescription>
				</CardFooter>
			</Card>
		</div>
	);
};

export default Home;
