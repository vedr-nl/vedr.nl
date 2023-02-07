import { Box, Typography } from "@mui/material";
import React from "react";
import fontColor from "../styles/theme/fontColor";

const TitleText = ({ content }: any) => {
  return (
    <Box
    className="title-box"
    >
      <Typography variant="h1">{content.title}</Typography>
      <Box textAlign={"left"}>
        <Typography> {content.description}</Typography>
      </Box>
    </Box>
  );
};

export default TitleText;
