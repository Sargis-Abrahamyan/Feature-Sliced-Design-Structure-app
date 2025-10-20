import React from "react";
import TopNav from "./components/topNav/TopNav";
import { Box } from "@mui/material";

export default function Header() {
    return (
        <Box component='header' sx={{ width: "100%", height: "60px", mb: 2 }}>
            <TopNav>
                <h1>TopNav</h1>
            </TopNav>
        </Box>
    );
}
