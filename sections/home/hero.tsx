import { Box, Typography } from "@mui/material";

const Hero = ({content}:any) => {
    return (
    <Box className="title-home-box">
        <Typography variant='h1' sx={{ mb:'1rem', maxWidth:{xs: '80%', md: '80%', lg:'70%'}, margin:'auto' }}>{content.title}</Typography>
        <Typography variant='subtitle1'>{content.underTitle}</Typography>   
    </Box>
)}

export default Hero;
