import { Box, Button, Typography, useMediaQuery, useTheme } from '@mui/material'
import React from 'react'
import colors from '../styles/theme/colors'
import fontColors from "../styles/theme/fontColor";
import Link from "next/link";
import { ChevronRight } from "lucide-react";


const CaseItem = ({content, index}:any) => {
    const theme = useTheme();
    const greaterThanMed = useMediaQuery(theme.breakpoints.up("md"));
    let isEven = index % 2 == 0
    return (
      <>
        {greaterThanMed ? (
          <Link href={"werk/" + content.fields.slug}>
            <Box
              className="text-parent-box"
              display={"flex!important"}
              mt={"8rem"}
              gap={12}
              key={index}
              flexDirection={
                isEven
                  ? { flexDirection: "row" }
                  : { flexDirection: "row-reverse" }
              }
            >
              <Box width={"40%"}>
                <img
                  className="image-detail"
                  src={content.fields.image.fields.file.url}
                  alt={"test"}
                />
              </Box>
              <Box width={"60%"}>
                <Box
                  ml={"1rem"}
                  mt={"0rem!important"}
                  bgcolor={"#fafafa"}
                  className="case-category-box"
                  width="max-content"
                >
                  <Typography fontWeight={600}>
                    {content.fields.category}
                  </Typography>
                </Box>
                <Box ml={"0.8rem"}>
                  <Typography variant="h2" mt={"2rem"}>
                    {content.fields.title}
                  </Typography>
                </Box>
                <Box ml={"1rem"} mb={"1rem"}>
                  <Typography>{content.fields.introShort}</Typography>
                </Box>
                <Box>
                  <Button variant="text">
                    <ChevronRight size={30} style={{ color: "#FF6565" }} />
                    Bekijken
                  </Button>
                </Box>
              </Box>
            </Box>
          </Link>
        ) : (
          <Link href={"werk/" + content.fields.slug}>
            <Box
              className="text-parent-box"
              display={"inline-block!important"}
              mt={"8rem"}
              gap={12}
              key={index}
              flexDirection={"column"}
            >
              <Box>
                <img
                  className="image-detail"
                  src={content.fields.image.fields.file.url}
                  alt={content.fields.image.fields.title}
                />
              </Box>
              <Box>
                <Box
                  bgcolor={"#fafafa"}
                  className="case-category-box"
                  mt={"2rem"}
                  width={{ xs: "100%", md: "50%" }}
                >
                  <Typography fontWeight={600}>
                    {content.fields.category}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="h2" mt={"2rem"}>
                    {content.fields.title}
                  </Typography>
                </Box>
                <Box mb={"1rem"}>
                  <Typography>{content.fields.introShort}</Typography>
                </Box>
                <Box ml={"-1rem"}>
                  <Button variant="text">
                    <ChevronRight size={30} style={{ color: "#FF6565" }} />
                    Bekijken
                  </Button>
                </Box>
              </Box>
            </Box>
          </Link>
        )}
      </>
    );
}

export default CaseItem