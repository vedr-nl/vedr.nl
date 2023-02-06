import { Box, Typography } from "@mui/material";
import React from "react";
import fontColor from "../../styles/theme/fontColor";

const TitleText = () => {
  return (
    <>
      <Box
        mt={"20vh"}
        maxWidth={{ xs: "90%", sm: "100%", md: "80%", lg: "50%", xl: "50%" }}
        textAlign={"center"}
      >
        <Typography variant="h1">Privacy beleid</Typography>
      </Box>
      <Box textAlign={"left"}>
        <Typography>Hier komt beschrijving</Typography>
      </Box>
    </>
  );
};

export default TitleText;
