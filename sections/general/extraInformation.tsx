import { Box, Button, Typography } from "@mui/material";
import Link from "next/link";
import colors from "../../styles/theme/colors";
import fontColors from "../../styles/theme/fontColor";
import fontColor from "../../styles/theme/fontColor";

const ExtraInformation = ({content}:any) => {
    return (
    <Box className="parent-box-white" sx={{
        pl: { xs: '20px', md: '120px' },
        pr: { xs: '20px', md: '120px' },
        textAlign: 'center'
    }}>
        <Box
            className="child-box container"
            sx={{
                m: 'auto',
                flexDirection: { xs: 'column', md: 'row' }
            }}>

            <Box width={{xs:'100%', md:'80%'}} margin={'auto'}>
                <Typography variant="h2">{content.title}</Typography>
                <Box maxWidth={{xs:'100%', md:'80%'}} m={'auto'}>
                    <Typography variant="caption">{content.intro}</Typography>
                    <Typography whiteSpace={'pre-line'} mt={'1rem'}>{content.description}</Typography>
                </Box>
            </Box>

        </Box>
    </Box>
)}

export default ExtraInformation;
