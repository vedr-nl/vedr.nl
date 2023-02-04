import { Box, Grid, Typography } from '@mui/material'
import React from 'react'
import * as Unicons from '@iconscout/react-unicons';
import Link from 'next/link';


const IconNextToText = ({content}:any) => {
  return (
    <Box
    sx={{
      display: 'flex',
      gap: {xs: 0, md:'4rem'},
      mt: {xs:'3rem', md: 0},
      flexDirection: { xs: "column", md: "row" },
    }}
    >
        <Box style={{
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
        }}>
            <Unicons.UilUserCircle width={'50px'} height={'50px'} />
            <Typography ml={'1rem'}>{content.name}</Typography>
        </Box>

        <Box style={{
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
        }}>
            <Unicons.UilGlobe width={'50px'} height={'50px'} />
            <Link href={'https://' + content.websiteUrl}><Typography ml={'1rem'}>{content.websiteUrl}</Typography></Link>
        </Box>
        
    </Box>
  )
}

export default IconNextToText