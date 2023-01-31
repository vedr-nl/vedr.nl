import { Box, Typography } from "@mui/material";
import React, { useRef } from "react";
import fontColor from "../../styles/theme/fontColor";

const Hero = () => {
  return (
    <Box className="title-box">
      <Typography variant="h2">
        Onze <span style={{ color: fontColor.accent }}>Trots</span>{" "}
      </Typography>
    </Box>
  );
};

export default Hero;
