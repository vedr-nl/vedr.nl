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
                    <Box className='card-background' sx={{backgroundImage:`url(${object.fields.image.fields.file.url})`, backgroundSize:'cover'}}>
                        <Box className='card-content-box'>
                            <Typography className='card-content-category'>{object.fields.category}</Typography>
                            <Typography className='card-content-title' variant='h3'>{object.fields.title}</Typography>
                            <Link href={'werk/' + object.fields.slug}><Button variant='light'>Bekijken</Button></Link>
                        </Box>
                    </Box>
                </Box>
                );
            })}            
        </CarouselComponent>
    </Box>
)}