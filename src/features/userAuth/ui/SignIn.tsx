import React, { useActionState } from "react";
import { signInAction } from "../server/signInAction";

export default function SignIn() {
    const [message, formAction, isPending] = useActionState(signInAction, null);

    return <form action={formAction}>SignIn</form>;
}
