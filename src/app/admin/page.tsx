import { clerkClient} from "@clerk/nextjs/server";
import { removeRole, setRole } from "./actions";
import { Button } from "@/components/ui/button";
import Form from "next/form"


export default async function Admin() {
    const client = await clerkClient();
    const users = (await client.users.getUserList()).data

  return (
    <>
      {users.map((user) => (
        <div
          key={user.id} 
          className={`flex items-center justify-between gap-4 p-4"
          ${users.indexOf(user) % 2 === 0
            ? "bg-neutral-50 dark:bg-neutral-800"
            : "bg-white dark:bg-neutral-900"}`
          }
          >
            <div className="flex gap-8">
                <div className="dark:text-neutral-200">
                    {user.firstName} {user.lastName}
                </div>
                <div className="dark:text-neutral-200">
                    {user.emailAddresses.find(
                        (email) => email.id === user.primaryEmailAddressId
                        )?.emailAddress || "No email"}
                </div>

                <div className="dark:text-neutral-200">
                    {user.publicMetadata.role as string || "No role"}
                </div>
                <div className="dark:text-neutral-200">
                    {user.imageUrl ? (
                        <img src={user.imageUrl} alt={`${user.firstName} ${user.lastName}`} className="w-10 h-10 rounded-full" />
                    ) : (
                        <div className="w-10 h-10 rounded-full bg-neutral-200 dark:bg-neutral-700" />
                    )}
                </div>
            </div>

            <div className="flex gap-2">
                <Form action={setRole} method="post" className="inline">
                    <input 
                        type="hidden" 
                        name="id" 
                        value={user.id} />
                    <input 
                        type="hidden" 
                        name="role" 
                        value="admin" />
                    <Button 
                        type="submit"
                        variant="outline"
                        className="px-2 py-1 text-sm border border-neutral-300 dark:border-neutral-600 dark:text-neutral-200 dark:hover:bg-neutral-700">
                        Make Admin
                    </Button>
                </Form>

                <Form action={setRole} method="post" className="inline">
                    <input 
                        type="hidden" 
                        name="id" 
                        value={user.id} />
                    <input 
                        type="hidden" 
                        name="role" 
                        value="member" />
                    <Button 
                        type="submit"
                        variant="outline"
                        className="px-2 py-1 text-sm border border-neutral-300 dark:border-neutral-600 dark:text-neutral-200 dark:hover:bg-neutral-700">
                        Make Member
                    </Button>
                </Form>

                <Form action={removeRole} method="post" className="inline">
                    <input 
                        type="hidden" 
                        name="id" 
                        value={user.id} />
                    <Button 
                        type="submit"
                        variant="outline"
                        className="px-2 py-1 text-sm border border-neutral-300 dark:border-neutral-600 dark:text-neutral-200 dark:hover:bg-neutral-700">
                        Remove Role
                    </Button>
                </Form>
            </div>
        </div>
      ))}
    </>
  );
}
