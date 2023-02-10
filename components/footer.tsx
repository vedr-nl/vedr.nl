import { Box, Divider, Typography } from "@mui/material";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {

    return (
    <Box className="container" sx={{maxWidth:'85%', margin:'auto', mt:'2rem'}}>
        <Box sx={{
            display:'flex', 
            justifyContent:'space-between',
            flexDirection:{xs:'column', md:'row'}
            }}>
            <Box mb={{xs:'3rem', md: '0rem'}} width={'200px'} height={'100px'} mt={'3rem'} className="image-box-no-specified-height">
                <Image src={"/logo-normal.svg"} alt={"logo vedr"} fill></Image>
            </Box>

            <Box 
            display={'flex'} 
            mt={{xs: '0rem', md:'6rem'}} 
            flexDirection={{xs: 'column', md: 'row'}}
            gap={'10px'}
            >
                <Box>
                    <Link href="https://vserver512.axc.eu/"><Typography className="footer-link">Inloggen op hosting</Typography></Link>
                    <Link href="https://www.teamviewer.com/nl/download/"><Typography className="footer-link">Teamviewer downloaden</Typography></Link>
                </Box>

                <Box ml={{xs:'0rem', md:'5rem'}}>
                    <Link href="/privacy-beleid"><Typography className="footer-link">Privacy beleid</Typography></Link>
                    <Link href="/algemene-voorwaarden"><Typography className="footer-link">Algemene voorwaarden</Typography></Link>
                </Box>
            </Box>
        </Box>

        <Divider sx={{borderColor:'#6A6A6A'}}/>
        <Box display={'flex'} mt={'-1rem'}>
            <Box mr={'1rem'} style={{cursor:'pointer'}}>
                <Link href={"https://www.facebook.com/VedrNL"}>
                    <Box className="image-box-no-specified-height" width={'35px'} height={'100px'}>
                        <Image src={"/icons/facebook-logo.svg"} alt={"facebook van Vedr"} fill></Image>
                    </Box>
                </Link>
            </Box>
            <Box mr={'1rem'} style={{cursor:'pointer'}}>
                <Link href={"https://www.instagram.com/vedr.nl/"}>
                <Box className="image-box-no-specified-height" width={'35px'} height={'100px'}>
                        <Image src={"/icons/instagram-logo.svg"} alt={"instagram van Vedr"} fill></Image>
                    </Box>
                </Link>
            </Box>
            <Box style={{cursor:'pointer'}}>
                <Link href={"https://www.linkedin.com/company/vedr/"}>
                <Box className="image-box-no-specified-height" width={'35px'} height={'100px'}>
                        <Image src={"/icons/linkedin-logo.svg"} alt={"linkedin van Vedr"} fill></Image>
                    </Box>
                </Link>
            </Box>
        </Box>
    </Box>

)}