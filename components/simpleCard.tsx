import { Box, Divider, Typography } from "@mui/material";

export default function SimpleCard({content}:any) {

    return (
    <Box>
        {content.order != 2 ? <Divider sx={{border: 0, mt:'1.5rem'}}/>:null}
        <Box className="simple-card-component" sx={{textAlign: 'center', margin: '10px' }}>
            <Typography variant='h3' sx={{ mb: '1rem' }}>{content.title}</Typography>
            <Typography>{content.description}</Typography>
        </Box>
    </Box>

)}