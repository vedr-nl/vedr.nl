import { Box, Button, Typography, useMediaQuery, useTheme } from "@mui/material";
import Link from "next/link";
import CarouselComponent from "../../components/carousel";



export default function Carousel({cases}:any) {
    const theme = useTheme();
    const greaterThanMed = useMediaQuery(theme.breakpoints.up("md"));
    let amountOfCases = 1;
    if(greaterThanMed) {
        amountOfCases = 2;
    }
    return (
    <Box sx={{ maxWidth: 1200, ml: {xs:'-7.5rem', md:'auto'}, mr: 'auto' }}>
        <CarouselComponent show={amountOfCases} infiniteLoop>
            {cases.map((object:any, index:number) => {
                return (
                  <Box key={index}>
                    <Box
                      className="card-background"
                      sx={{
                        position: "relative", // belangrijk voor overlay positioning
                        backgroundImage: `url(${object.fields.image.fields.file.url})`,
                        backgroundSize: "cover",
                        backgroundRepeat: "no-repeat",
                        minHeight: 400,
                        margin: 1.5, // 12px
                        borderRadius: 2, // 10px ongeveer
                      }}
                    >
                      {/* Zwarte overlay */}
                      <Box
                        sx={{
                          position: "absolute",
                          top: 0,
                          left: 0,
                          right: 0,
                          bottom: 0,
                          borderRadius: 2,
                          zIndex: 1,
                          background:
                            "linear-gradient(to right, rgba(0,0,0,0.5), rgba(0,0,0,0))",
                        }}
                      />

                      {/* Content Box */}
                      <Box
                        className="card-content-box"
                        sx={{
                          position: "relative",
                          zIndex: 2, // zodat content boven overlay ligt
                          color: "white", // tekst beter leesbaar op donker
                          padding: 2,
                        }}
                      >
                        <Typography className="card-content-category">
                          {object.fields.category}
                        </Typography>
                        <Typography className="card-content-title" variant="h3">
                          {object.fields.title}
                        </Typography>
                        <Link href={"werk/" + object.fields.slug}>
                          <Button variant="light">Bekijken</Button>
                        </Link>
                      </Box>
                    </Box>
                  </Box>
                );
            })}            
        </CarouselComponent>
    </Box>
)}