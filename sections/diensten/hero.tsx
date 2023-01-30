import { Box, Typography } from "@mui/material";

const Hero = ({content}:any) => {
    return (
    <Box className="title-box">
        <Typography sx={{ 
            mb:'1rem', 
            fontSize:{xs: '24px', lg:'32px'}, 
            maxWidth:{xs: '70%', md: '80%', lg:'850px'}, 
            lineHeight: 1.5,
            margin:'auto' 
            }}>
                {content.title}
        </Typography>
    </Box>
)}

export default Hero;
