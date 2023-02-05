import { Box, Typography } from "@mui/material";
import React from "react";
import fontColor from "../../styles/theme/fontColor";


const Hero = () => {
  return (
    <Box mt={'20vh'} maxWidth={{xs: '90%', sm: '100%', md: '80%', lg:'50%', xl:'50%'}} textAlign={'center'}>
      <Typography variant="h1">Durf jij het <span style={{ color: fontColor.accent }}>avontuur</span> aan te gaan?</Typography>
    </Box>
  );
};

export default Hero;
