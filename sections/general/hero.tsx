import { Box, Typography } from "@mui/material";

const Hero = ({content}:any) => {
    return (
    <Box className="title-box">
        <Typography variant="h1">{content.title}</Typography>
        <Typography sx={{ 
            mb:'1rem', 
            fontSize:{xs: '24px', lg:'32px'}, 
            maxWidth:{xs: '70%', md: '80%', lg:'850px'}, 
            lineHeight: 1.3,
            margin:{xs:'auto', lg:'0'}
            }}>
                {content.description}
        </Typography>
    </Box>
)}

export default Hero;
