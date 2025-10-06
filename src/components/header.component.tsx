import React from 'react';
import {Box, Button, Typography} from "@mui/material";
import {LanguageSelect} from "./languageSelect.component.tsx";
import {useNavigate} from "react-router-dom";

const HeaderComponent: React.FC = () => {
    const navigate = useNavigate();

    return (
        <Box
            boxShadow="0px 5px 5px -2px rgba(0, 0, 0, 0.1)"
            margin="0"
            padding="0"
        >
            <Box
                display="flex"
                flexDirection="row"
                alignItems="center"
                justifyContent="space-between"
                padding="20px 100px"
            >
                <Box
                    display="flex"
                    flexDirection="row"
                    alignItems="center"
                    justifyContent="space-between"
                >
                    <Typography
                        variant="h2"
                        sx={{ cursor: "pointer"}}
                        onClick={() => navigate("/")}
                    >
                        News App
                    </Typography>
                    <Box>
                        <Button
                            color="inherit"
                            onClick={() => navigate("/categories")}
                        >
                            Categories
                        </Button>
                    </Box>
                </Box>

                <LanguageSelect/>
            </Box>
        </Box>

    );
};

export default HeaderComponent;