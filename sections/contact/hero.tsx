import { Box, Typography } from "@mui/material";
import React, { useRef } from "react";
import { useHover } from "usehooks-ts";
import fontColor from "../../styles/theme/fontColor";

const TitleContact = () => {
  return (
    <Box>
      <Typography variant="h2">Durf jij het <span style={{ color: fontColor.accent }}>avontuur</span> aan te gaan?</Typography>
    </Box>
  );
};

export default TitleContact;
