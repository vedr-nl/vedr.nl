import React from "react";
import Image from "next/image";
import colors from "../../styles/theme/colors";
import { Box, Grid, Typography } from "@mui/material";
import fontColor from "../../styles/theme/fontColor";
import TitleWithText from "../../components/title-with-text";
import { motion } from "framer-motion";

const Aanpak = ({ content }: any) => {
  return (
    <Box
      className="background-box"
      sx={{
        background: colors.primary["500"],
        pl: { xs: "20px", sm: "30px", md: "120px" },
        pr: { xs: "20px", sm: "30px", md: "120px" },
        pt: "4rem",
        pb: "8rem!important",
      }}
    >
      <Box
        className="container"
        sx={{
          mb: "8rem",
          display: "flex",
          flexDirection: { xs: "column", lg: "row" },
          gap: "3rem",
          m: "auto",
        }}
      >
        <Box
          sx={{
            width: { xs: "100%", lg: "60%" },
            mt: { xs: "-30%", lg: "-20%", xl: "-17%" },
            mb: "3rem",
          }}
        >
          <Box
            width={"100%"}
            height={{ xs: "400px", md: "500px", lg: "600px", xl: "900px" }}
            className="image-box-no-specified-height"
          >
            <Image src={content.image.src} alt={content.image.alt} fill />
          </Box>
        </Box>
        <Box
          sx={{
            width: { xs: "100%", lg: "40%" },
            mt: { xs: "-6rem", sm: "-2rem", lg: "2rem" },
            mb: { xs: "3rem", lg: "0rem" },
          }}
          color={{ color: fontColor.secondary }}
        >
          <Typography variant="h2" color={{ color: fontColor.secondary }}>
            Onze <span style={{ color: fontColor.accent }}>aanpak</span>
          </Typography>

          <Typography sx={{ mb: "2rem", fontWeight: 600 }}>
            {content.intro}
          </Typography>
          <Typography>{content.description}</Typography>
        </Box>
      </Box>

      <motion.div
        initial={{ y: 100 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{
          type: "spring",
          stiffness: 100,
          duration: 2,
        }}
      >
        <Grid container className="container" margin="auto">
          {content.points.map((object: any, index: number) => {
            return <TitleWithText content={object} key={index} />;
          })}
        </Grid>
      </motion.div>
    </Box>
  );
};

export default Aanpak;
