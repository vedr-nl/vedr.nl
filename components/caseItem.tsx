import { Box, Button, Typography, useMediaQuery, useTheme } from '@mui/material'
import React from 'react'
import colors from '../styles/theme/colors'
import fontColors from '../styles/theme/fontColor'
import * as Unicons from '@iconscout/react-unicons';
import Link from 'next/link';

const CaseItem = ({content, index}:any) => {
    const theme = useTheme();
    const greaterThanMed = useMediaQuery(theme.breakpoints.up("md"));
    let isEven = index % 2 == 0
    return (
        <>
        {greaterThanMed ? 
            <Box className="text-parent-box" display={'flex!important'} mt={'8rem'} gap={12} key={index} flexDirection={isEven ? {flexDirection:'row'} : {flexDirection:'row-reverse'}}>
            <Box width={'40%'}>
                <img className='image-detail' src={content.fields.image.fields.file.url} alt={'test'}/>
            </Box>
            <Box width={'60%'}>
                <Box ml={'1rem'} bgcolor={colors.primary['500']} className="case-category-box" width={{xs:'100%', md:'50%'}}>
                    <Typography color={fontColors.secondary}>{content.fields.category}</Typography>
                </Box>
                <Box ml={'0.8rem'}>
                    <Typography variant="h2" mt={'2rem'}>{content.fields.title}</Typography>
                </Box>
                <Box  ml={'1rem'} mb={'1rem'}>
                    <Typography>{content.fields.introShort}</Typography>
                </Box>
                <Box>
                    <Link href={'werk/' + content.fields.slug}><Button variant="text"><Unicons.UilAngleRightB width="30px" height="30px" style={{ color: "#FF6565" }} />Bekijken</Button></Link>
                </Box>
            </Box>
        </Box>:
        
        <Box className="text-parent-box" display={'inline-block!important'} mt={'8rem'} gap={12} key={index} flexDirection={'column'}>
            <Box>
                <img className='image-detail' src={content.fields.image.fields.file.url} alt={content.fields.image.fields.title}/>
            </Box>
            <Box>
                <Box bgcolor={colors.primary['500']} className="case-category-box" width={{xs:'100%', md:'50%'}}>
                    <Typography color={fontColors.secondary}>{content.fields.category}</Typography>
                </Box>
                <Box>
                    <Typography variant="h2" mt={'2rem'}>{content.fields.title}</Typography>
                </Box>
                <Box mb={'1rem'}>
                    <Typography>{content.fields.introShort}</Typography>
                </Box>
                <Box ml={'-1rem'}>
                <Link href={'werk/' + content.fields.slug}><Button variant="text"><Unicons.UilAngleRightB width="30px" height="30px" style={{ color: "#FF6565" }} />Bekijken</Button></Link>
                </Box>
            </Box>
        </Box>  
        }   
        
        </>

    )
}

export default CaseItem