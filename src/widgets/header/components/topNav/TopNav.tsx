"use client";

import useTopNav from "./useTopNav";
import { Box } from "@mui/material";
import "./topNav.css";

interface TopNavProps {
    children: React.ReactNode;
}

export default function TopNav({ children }: TopNavProps) {
    const topNavRef = useTopNav();

    return (
        <Box ref={topNavRef} component='div' className='top-nav'>
            {children}
        </Box>
    );
}
