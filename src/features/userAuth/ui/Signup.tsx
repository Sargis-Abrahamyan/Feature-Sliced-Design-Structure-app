import React, { useActionState } from "react";
import { signupAction } from "../server/signupAction";

export default function SignUp() {
    const [message, formAction, isPending] = useActionState(signupAction, null);

    return <form action={formAction}>SignIn</form>;
    return <div>SignUp</div>;
}
