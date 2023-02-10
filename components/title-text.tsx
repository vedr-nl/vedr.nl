import { Box, Typography } from "@mui/material";
import React from "react";
import { documentToReactComponents } from "@contentful/rich-text-react-renderer";

const TitleText = ({ content }: any) => {
  return (
    <Box
      className="title-box container"
      sx={{
        textAlign: "left !important",
        pl: { xs: "20px", sm: "120px" },
        pr: { xs: "20px", sm: "120px" },
        width: { xs: "100%", lg: "80%" },
      }}
    >
      <Typography variant="h1">{content.title}</Typography>
      <Box
        sx={{
          mt: "2rem",
        }}
      >
        {documentToReactComponents(content.text)}
      </Box>
    </Box>
  );
};

export default TitleText;
