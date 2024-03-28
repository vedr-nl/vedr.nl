import { Box, Typography, Zoom } from "@mui/material";
import { motion } from "framer-motion";
import React, { useState } from "react";

const Aangenaam = ({ content }: any) => {
  const [cardIsShown, setCardIsShown] = useState({
    status: false,
    element: null,
  });

  return (
    <Box
      className="flex-parent-aangenaam-box container"
      sx={{
        mt: { xs: "2rem", md: "8rem", lg: "12rem" },
        flexDirection: { xs: "column", lg: "row" },
      }}
    >
      <motion.div
        initial={{ x: -50 }}
        animate={{ x: 0 }}
        transition={{ type: "spring", stiffness: 200, duration: 5 }}
      >
        <Box pt={"4rem"}>
          <Typography variant="h1">{content.title}</Typography>
          <Typography
            sx={{ width: { md: "100%", lg: "70%!important" }, mb: "3rem" }}
          >
            {content.description}
          </Typography>
        </Box>
      </motion.div>

      {content.employees.map((object: any, index: any) => {
        return (
          <Box
            key={index}
            className="employee-background-box"
            onMouseEnter={() =>
              setCardIsShown({ status: true, element: index })
            }
            onMouseLeave={() =>
              setCardIsShown({ status: false, element: index })
            }
            sx={{
              backgroundImage: `url(${object.image.src})`,
              maxWidth: { xs: "100%", lg: "300px" },
              height: { xs: "400px", sm: "600px", md: "800px", lg: "400px" },
            }}
          >
            <Zoom
              in={cardIsShown.status == true && cardIsShown.element == index}
              unmountOnExit
            >
              <Box className="employee-details-box">
                <Typography className="employee-details-title" variant="h4">
                  {object.name}
                </Typography>
                <Typography whiteSpace={"pre-line"}>
                  {object.description}
                </Typography>
              </Box>
            </Zoom>
          </Box>
        );
      })}
    </Box>
  );
};

export default Aangenaam;
