import { Box, Typography } from "@mui/material";
import React from "react";
import IconNextToText from "../../components/icon-next-to-text";
import fontColor from "../../styles/theme/fontColor";
import * as Unicons from '@iconscout/react-unicons';



const TitleContact = () => {
  return (
    <Box>
      <Typography variant="h2">Durf jij het <span style={{ color: fontColor.accent }}>avontuur</span> aan te gaan?</Typography>
    </Box>
  );
};

export default TitleContact;
