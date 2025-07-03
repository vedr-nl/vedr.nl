import { Box, List, ListItem, ListItemButton, ListItemText, Typography } from "@mui/material";
import Link from "next/link";
import Image from "next/image";
import fontColors from "../styles/theme/fontColor";
import colors from "../styles/theme/colors";
import { ChevronRight } from "lucide-react";

export default function ExtensiveCard({item}:any) {

    return (
      <Box
        className="anchor"
        flex={"45%"}
        p={{ xs: "0", md: "0px 50px 0px 50px" }}
        id={item.id}
      >
        <Box
          className="image-box-no-specified-height"
          width={"100px"}
          height={"150px"}
        >
          <Image src={item.image.src} alt={item.image.alt} fill />
        </Box>
        <Typography variant="h3" color={fontColors.secondary} mt={"1rem"}>
          {item.title}
        </Typography>
        <Typography color={fontColors.secondary}>{item.description}</Typography>
        {item.pageItems.length > 0 && (
          <Box sx={{ ml: "-1.5rem", mt: { xs: "2rem", md: "1rem" } }}>
            <List>
              {item.pageItems.map((page: any) => (
                <Link key={page.label} href={page.url} passHref>
                  <ListItem
                    className="list-item"
                    sx={{ height: "3rem" }}
                    key={page.label}
                  >
                    <ChevronRight
                      width="30px"
                      height="30px"
                      style={{ color: "#FF6565" }}
                    />
                    <ListItemButton sx={{ color: colors.white }}>
                      <ListItemText primary={page.label} />
                    </ListItemButton>
                  </ListItem>
                </Link>
              ))}
            </List>
          </Box>
        )}
      </Box>
    );}