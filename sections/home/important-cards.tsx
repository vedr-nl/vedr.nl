import { Box, Typography, useMediaQuery, useTheme } from "@mui/material";
import { title } from "process";
import SimpleCard from "../../components/simpleCard";

const ImportantCards = ({content}:any) => {
    const theme = useTheme();
    const lessThanMd = useMediaQuery(theme.breakpoints.down("md"));

    return (
    <Box sx={{textAlign: 'center', mt: '8rem' }}>
        <Typography variant='h2'>Dit vinden wij belangrijk</Typography>

        <Box className="container" sx={{ display: 'flex', maxWidth: '80%', margin: 'auto', flexDirection:{xs:'column', md:'row'} }}>
            {content.cardContent.map((obj:any, index:number) => {
                return (
                <Box key={index}>
                    {lessThanMd?
                    <SimpleCard content={{ title:obj.title, description:obj.description, order:0 }} />
                    :
                    <SimpleCard content={{ title:obj.title, description:obj.description, order:obj.order }} />
                    }
                </Box>
                );
            })}
        </Box>

    </Box>
)}

export default ImportantCards;