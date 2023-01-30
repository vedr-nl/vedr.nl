import { Box, Typography, Zoom } from "@mui/material";
import React, { useState } from "react";

const Aangenaam = ({ content }: any) => {
  const [cardIsShown, setCardIsShown] = useState({status: false, element:null});

  return (
    <Box
      className="flex-parent-aangenaam-box container"
      sx={{
        mt: { xs: "2rem", md: "8rem", lg: "12rem" },
        flexDirection: { xs: "column", lg: "row" },
      }}
    >
      <Box pt={'4rem'}>
        <Typography variant="h1">{content.title}</Typography>
        <Typography
          sx={{ width: { md: "100%", lg: "70%!important" }, mb: "3rem" }}
        >
          {content.description}
        </Typography>
      </Box>

      {content.employees.map((object:any, index:any) => {
        return (
        <Box
        key={index}
        className="employee-background-box"
        onMouseEnter={() => setCardIsShown({status:true, element:index})}
        onMouseLeave={() => setCardIsShown({status:false, element:index})}
        sx={{
          backgroundImage: `url(${"https://www.seekpng.com/png/detail/110-1100707_person-avatar-placeholder.png"})`,
          maxWidth: {xs: '100%', lg: '300px'},
        }}>
          <Zoom in={cardIsShown.status == true && cardIsShown.element == index} unmountOnExit>
            <Box className="employee-details-box">
              <Typography className="employee-details-title" variant="h4">
                {object.name}
              </Typography>
              <Typography>
                {object.description}
              </Typography>
            </Box> 
          </Zoom>
        </Box>
      )})}            
    </Box>
  );
};

export default Aangenaam;
