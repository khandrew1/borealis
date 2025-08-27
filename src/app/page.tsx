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
			callbackURL: "/apply",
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
				<CardFooter className="flex-col">
					<CardDescription>Redirects to Application</CardDescription>
				</CardFooter>
			</Card>
		</div>
	);
};

export default Home;
