import { Box, Typography } from "@mui/material";
import React from "react";

export default function VisieMissie({content}:any) {
  return (
    <Box
      className="text-parent-box"
      sx={{
        pt: { xs: '8rem', lg: '12rem' },
        flexDirection: { xs: "column", md: "row" }, 
        maxWidth: '80%',
        textAlign: 'center',
        mb: {xs: '4rem', md:'16rem'},
        gap: "3rem" 
      }}
    >
    {content.values.map((object:any, index:number) => {
      return (
        <Box key={index} sx={{ mb: { xs: "3rem", md: "0",  }}}>
          <Typography variant="h2">{object.title}</Typography>
  
          <Typography
            sx={{ width: { md: "100%", lg: "70%!important" }, 
            mb: "3rem", textAlign: 'center', margin: 'auto' }}>
            {object.description}
          </Typography>
        </Box>
      )
    })}
    </Box>
  );
};

