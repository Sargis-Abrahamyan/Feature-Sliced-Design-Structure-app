import React, { useActionState } from "react";
import { logoutAction } from "../server/logoutAction";

export default function Logout() {
    const [message, formAction, isPending] = useActionState(logoutAction, null);
    return <div>Logout</div>;
}
