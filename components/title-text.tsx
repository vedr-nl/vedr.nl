import { Box, Typography } from "@mui/material";
import React from "react";
import fontColor from "../styles/theme/fontColor";

const TitleText = ({content}:any) => {
  return (
    <>
      <Box
        mt={"20vh"}
        maxWidth={{ xs: "90%", sm: "100%", md: "80%", lg: "50%", xl: "50%" }}
        textAlign={"center"}
      >
        <Typography variant="h1">
        {content.title}
        </Typography>
      </Box>
      <Box textAlign={"left"}>
        <Typography> {content.description}</Typography>
      </Box>
    </>
  );
};

export default TitleText;
