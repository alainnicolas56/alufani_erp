import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

//const isProtectedRoute = createRouteMatcher(['/user-profile']);
const isPublicRoute = createRouteMatcher(["/", "/sign-in(.*)", "/sign-up(.*)"]);

// Routes de développement non protégées
const isDevRoute = createRouteMatcher(["/api/dev(.*)"]);

const isAdminRoute = createRouteMatcher(["/admin(.*)"]);

export default clerkMiddleware(async (auth, req) => {
  const { userId, redirectToSignIn } = await auth();

  // Bloquer les routes de développement en production
  if (isDevRoute(req) && process.env.NODE_ENV === "production") {
    return new NextResponse("Not Found", { status: 404 });
  }

  // Permettre l'accès aux routes de développement sans authentification (en dev uniquement)
  if (isDevRoute(req) && process.env.NODE_ENV !== "production") {
    return NextResponse.next();
  }

  if (
    isAdminRoute(req) &&
    (await auth()).sessionClaims?.metadata?.role !== "admin"
  ) {
    const url = new URL("/", req.url); // or set to "/" if you want to redirect to home
    return NextResponse.redirect(url);
  }

  if (!userId && !isPublicRoute(req)) {
    // If user is not authenticated, redirect to sign-in page
    return redirectToSignIn();
  }
  //if (isProtectedRoute(req)) await auth.protect()
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
  ],
};
