import { Box, Divider, Typography, Grid } from "@mui/material";
import fontColor from "../styles/theme/fontColor";

export default function TitleWithText({content}:any) {

    return (
 
    <Grid item xs={12} md={6} lg={3} sx={{
        color:{ color: fontColor.secondary },
        mt: {xs: "2rem", lg: "0rem"},
        px: {xs: "0", sm:"1.5rem"},
        textAlign:{xs:"left", md:"center"}
        }}>
        <Typography variant="h3">
       {content.title}
        </Typography>
        <Typography>{content.description}</Typography>
    </Grid>
    // </Box>

)}