import { NextResponse, NextRequest } from "next/server";
import { headers } from "next/headers";
import { auth } from "@/utils/auth";

export const middleware = async (request: NextRequest) => {
	const session = await auth.api.getSession({
		headers: await headers(),
	});

	if (!session) {
		return NextResponse.redirect(new URL("/", request.url));
	}

	return NextResponse.next();
};

export const config = {
	runtime: "nodejs",
	matcher: ["/admin"],
};
