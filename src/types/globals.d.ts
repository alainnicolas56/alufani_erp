export {}

export type Roles = "admin" | "member" | "guest";

declare global {
    interface CustomJwtSessionClaims {
        metadata: {
            role?: Roles;
        };
    }
}
