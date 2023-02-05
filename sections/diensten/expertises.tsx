import { Box } from "@mui/material";
import colors from "../../styles/theme/colors";
import ExtensiveCard from "../../components/extensiveCard";
import React from "react";

const Expertises = ({content}:any) => {
    return (
    <Box className="background-box" sx={{ 
        background: colors.primary['500'],
        pl: {xs: '20px', sm: '120px'},
        pr: {xs: '20px', sm: '120px'},
        pb: '8rem!important'
        }}>
        
        <Box className="flex container" gap={12} flexWrap={'wrap'} mt={'80px'}>
            {content.expertises.map((item:any) => (
                <ExtensiveCard item={item} />
            ))}
        </Box>
        
    </Box>
)}

export default Expertises;
