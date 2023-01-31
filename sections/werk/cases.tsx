import { Box, Typography, List, ListItem, ListItemButton, ListItemText, } from "@mui/material";
import Image from "next/image";
import colors from "../../styles/theme/colors";
import Link from "next/link";
import * as Unicons from '@iconscout/react-unicons';
import React from "react";

export default function Cases({ content }: any) {
  return (
    <Box
      className="text-parent-box"
      sx={{
        flexDirection: { xs: "column", md: "row" },
        mb: { xs: "4rem", md: "16rem" },
        gap: "3rem",
        display: "flex",
      }}
    >
      <Box sx={{ width: { xs: "100%", lg: "40%" } }}>
        <Box
          width={"400px"}
          height={{ xs: "400px", md: "500px", lg: "600px", xl: "900px" }}
          className="image-box-no-specified-height"
        >
          <Image src={content.image.src} alt={content.image.alt} fill />
        </Box>
      </Box>
      <Box
        sx={{
          width: { xs: "100%", lg: "60%" },
        }}
      >
        <Typography variant="h2">Onze aanpak</Typography>
        <Typography>{content.description}</Typography>

        <List>
          {content.bekijken.map((item: any) => (
            <Link key={item.label} href={item.link} passHref>
              <ListItem className="list-item" key={item.label}>
                <Unicons.UilAngleRightB
                  width="30px"
                  height="30px"
                  style={{ color: "#FF6565" }}
                />
                <ListItemButton sx={{ fontWeight: 600 }}>
                  <ListItemText primary={item.label} />
                </ListItemButton>
              </ListItem>
            </Link>
          ))}
        </List>
      </Box>
    </Box>
  );
}
