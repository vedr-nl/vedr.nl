import { Box, Button, Typography } from "@mui/material";
import Link from "next/link";
import colors from "../../styles/theme/colors";
import fontColors from "../../styles/theme/fontColor";
import fontColor from "../../styles/theme/fontColor";

const ExtraInformation = ({content}:any) => {
    return (
    <Box className="parent-box-white" sx={{
        pl: { xs: '20px', sm: '120px' },
        pr: { xs: '20px', sm: '120px' },
        textAlign: 'center'
    }}>
        <Box
            className="child-box"
            sx={{
                ml: { xs: '10px', md: '20px!important', lg: '120px!important' },
                mr: { xs: '0px', md: '20px!important', lg: '120px!important' },
                flexDirection: { xs: 'column', md: 'row' }
            }}>

            <Box width={'80%'} margin={'auto'}>
                <Typography variant="h2">{content.title}</Typography>
                <Typography variant="caption">{content.intro}</Typography>
                <Typography  mt={'1rem'}>{content.description}</Typography>
            </Box>

        </Box>
    </Box>
)}

export default ExtraInformation;
