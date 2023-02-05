import { Box, Grid, Typography } from '@mui/material'
import React from 'react'
import Link from 'next/link';


const IconNextToText = ({content}:any) => {
  return (
    <Box
    sx={{
      display: 'flex',
      gap: {xs: 0, md:'4rem'},
      mt: {xs:'3rem', md: 0},
      flexDirection: { xs: "column", md: "row" },
      justifyContent: 'center',
    }}
    >
        <Box style={{
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
        }}>
            {content.leftIcon}
            {content.leftUrlKind == 'null' ? 
            <Typography ml={'1rem'}>{content.leftText}</Typography>:
            <Link href={content.leftUrlKind + content.leftText}><Typography ml={'1rem'}>{content.leftText}</Typography></Link>
          }
        </Box>

        <Box style={{
            display: 'flex',
            alignItems: 'center',
            flexWrap: 'wrap',
        }}>
            {content.rigthIcon}
            <Link href={content.rightUrlKind + content.rightText}><Typography ml={'1rem'}>{content.rightText}</Typography></Link>
        </Box>
        
    </Box>
  )
}

export default IconNextToText