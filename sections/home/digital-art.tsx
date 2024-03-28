import { Box, Button, List, ListItem, ListItemButton, ListItemText, Typography, useMediaQuery, useTheme } from "@mui/material";
import Image from 'next/image'
import colors from "../../styles/theme/colors";
import fontColor from "../../styles/theme/fontColor";
import * as Unicons from '@iconscout/react-unicons';
import Link from "next/link";
import Carousel from "./carousel";
import React from "react";
import { motion } from "framer-motion";

const DigitalArt = ({ content, cases }: any) => {
  const theme = useTheme();
  const greaterThanMed = useMediaQuery(theme.breakpoints.up("md"));

  return (
    <>
      <Box
        className="background-box"
        sx={{
          background: colors.primary["500"],
          pl: { xs: "20px", sm: "120px" },
          pr: { xs: "20px", sm: "120px" },
        }}
      >
        <Box sx={{ display: "flex" }}>
          <Box
            className="image-box-no-specified-height"
            sx={{
              margin: "auto",
              mt: "-7rem",
              width: "1420px",
              height: { xs: "400px", md: "500px", lg: "900px" },
            }}
          >
            <Image src={content.image.src} alt={content.image.alt} fill />
          </Box>
        </Box>

        <motion.div
          initial={{ y: 100 }}
          whileInView={{ y: 0 }}
          viewport={{ once: true }}
          transition={{
            type: "spring",
            stiffness: 200,
            duration: 2,
          }}
        >
          <Box
            className="text-parent-box container"
            sx={{
              pl: { xs: "10px", md: "20px!important", lg: "120px!important" },
              pr: { xs: "10px", md: "20px!important", lg: "120px!important" },
              mt: { xs: "0rem", md: "5rem" },
              margin: "auto",
              flexDirection: { xs: "column", md: "row" },
              color: fontColor.secondary,
            }}
          >
            <Box sx={{ width: { sx: "100%", md: "70%" } }}>
              <Typography
                variant="h2"
                maxWidth={{ xs: "100%", md: "100%", lg: "60%" }}
              >
                {content.title}{" "}
                <span style={{ color: fontColor.accent }}>kunstwerken</span>
              </Typography>

              <Typography
                sx={{ width: { md: "100%", lg: "70%!important" }, mb: "3rem" }}
              >
                {content.description}
              </Typography>

              <Link href={content.buttonUrl}>
                <Button variant="light">{content.buttonText}</Button>
              </Link>
            </Box>
            <Box
              sx={{
                width: { xs: "100%", md: "30%" },
                ml: { xs: "-1rem", md: "0" },
                mt: { xs: "2rem", md: "0" },
              }}
            >
              <List>
                {content.expertises.map((item: any) => (
                  <Link key={item.label} href={item.link} passHref>
                    <ListItem className="list-item" key={item.label}>
                      <Unicons.UilAngleRightB
                        width="30px"
                        height="30px"
                        style={{ color: "#FF6565" }}
                      />
                      <ListItemButton sx={{ color: colors.white }}>
                        <ListItemText primary={item.label} />
                      </ListItemButton>
                    </ListItem>
                  </Link>
                ))}
              </List>
            </Box>
          </Box>
        </motion.div>

        {greaterThanMed ? (
          <Box className="carousel-background-box container" margin={"auto"}>
            <Carousel cases={cases} />
          </Box>
        ) : null}
      </Box>

      <Box
        className="carousel-background-box-mobile container"
        sx={{ display: { md: "none" }, mt: "6rem" }}
      >
        <Carousel cases={cases} />
      </Box>
    </>
  );
};

export default DigitalArt;
