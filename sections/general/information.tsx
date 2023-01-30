import { Box, Button, Typography } from "@mui/material";
import Link from "next/link";
import colors from "../../styles/theme/colors";
import fontColors from "../../styles/theme/fontColor";
import fontColor from "../../styles/theme/fontColor";

const Information = ({content}:any) => {
    return (
    <>
    <Box>
        <Link href="/diensten">
            <Button sx={{
                mt: '10px',
                position: 'absolute',
                right: 0,
                background: colors.primary['500'],
                color: fontColors.secondary,
                pl: '20px',
                pt: '10px'
            }}>Terug naar diensten</Button>
        </Link>
    </Box>
    <Box className="parent-box" sx={{
        pl: { xs: '20px', sm: '120px' },
        pr: { xs: '20px', sm: '120px' },
    }}>
        <Box
            className="child-box"
            sx={{
                ml: { xs: '10px', md: '20px!important', lg: '120px!important' },
                mr: { xs: '0px', md: '20px!important', lg: '120px!important' },
                flexDirection: { xs: 'column', md: 'row' }
            }}>

            <Box>
                <Typography variant="h2" color={fontColor.secondary}>{content.titleLeft}</Typography>
                <Typography color={fontColor.secondary}>{content.descriptionLeft}</Typography>
            </Box>

            <Box>
                <Typography variant="h2" color={fontColor.secondary}>{content.titleRight}</Typography>
                <Typography color={fontColor.secondary}>{content.descriptionRight}</Typography>
            </Box>

        </Box>
    </Box>
    </>
)}

export default Information;
