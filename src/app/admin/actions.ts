'use server'

import { auth, clerkClient } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";
import { Roles } from "@/types/globals";
import { revalidatePath } from "next/cache";

export async function setRole(formData: FormData) {
    const { sessionClaims } = await auth();

    if(sessionClaims?.metadata?.role !== "admin") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const client = await clerkClient();
    const id = formData.get("id") as string;
    const role = formData.get("role") as Roles;
    const ImageUrl = formData.get("profileImageUrl") as string;

    try {
        await client.users.updateUser(id, {
            publicMetadata: {
                role,
                ImageUrl
            }
        });
    } catch (error) {
        return NextResponse.json({ error: "Failed to update user" }, { status: 500 });
    }
}

export async function removeRole(formData: FormData) {
    const { sessionClaims } = await auth();

    if(sessionClaims?.metadata?.role !== "admin") {
        return NextResponse.json({ error: "Unauthorized" }, { status: 403 });
    }

    const client = await clerkClient();
    const id = formData.get("id") as string;

    try {
        await client.users.updateUser(id, {
            publicMetadata: {
                role: null
            }
        });
        revalidatePath("/admin");
        return NextResponse.json({ success: true }, { status: 200 });
    } catch (error) {
        return NextResponse.json({ error: "Failed to remove role" }, { status: 500 });
    }
}


    