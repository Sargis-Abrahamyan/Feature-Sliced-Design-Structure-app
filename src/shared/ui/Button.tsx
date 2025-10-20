"use client";

import * as React from "react";
import { ButtonBase } from "@mui/material";

type Props = {
    /** Optional design variant */
    variant?: "primary" | "secondary";
};

export default function Button({ variant = "primary", ...props }: Props) {
    return (
        <ButtonBase
            // You can still override size, onClick, etc. via {...props}
            {...props}
        />
    );
}
