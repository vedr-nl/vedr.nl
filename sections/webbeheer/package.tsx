import { Box, Button, Card, CardActions, CardContent, List, ListItem, ListItemText, Typography } from "@mui/material";
import Link from "next/link";
import colors from "../../styles/theme/colors";
import fontColors from "../../styles/theme/fontColor";
import fontColor from "../../styles/theme/fontColor";

const Package = ({content}:any) => {
    return (
    <Box className="parent-box-white container" sx={{
        pl: { xs: '20px', md: '120px' },
        pr: { xs: '20px', md: '120px' },
        mt: '0px!important'
    }}>
        <Box
            className="child-package-box"
            sx={{
                ml: { xs: '10px', md: '20px!important', lg: '120px!important' },
                mr: { xs: '0px', md: '20px!important', lg: '120px!important' },
                flexDirection: { xs: 'column', md: 'row' }
            }}>

            <Box>
                <Typography variant="h3" mb={'1rem'}>Wat er in het pakket zit</Typography>
                    <List>
                        <ListItem disablePadding><ListItemText>+ We houden de plugins, het thema en WordPress up-to-date.</ListItemText></ListItem>
                        <ListItem disablePadding><ListItemText>+ We kunnen kleine tekstuele wijzigingen doorvoeren.</ListItemText></ListItem>
                        <ListItem disablePadding><ListItemText>+ We kunnen afbeeldingen wijzigen (als deze hetzelfde formaat zijn, anders kunnen we dit in overleg bekijken).</ListItemText></ListItem>
                        <ListItem disablePadding><ListItemText>+ Pagina’s waar al een bestaand design van is, kunnen wij aanmaken en met gegeven content vullen.</ListItemText></ListItem>
                        <ListItem disablePadding><ListItemText>+ Support</ListItemText></ListItem>
                    </List>
                <Typography variant="h3" mt={'2rem'} mb={'1rem'}>Wat er niet in zit</Typography>
                <List>
                    <ListItem disablePadding><ListItemText>- Webshop producten toevoegen/wijzigen/verwijderen.</ListItemText></ListItem>
                    <ListItem disablePadding><ListItemText>- Grote wijzigingen die grote impact op de website hebben.</ListItemText></ListItem>
                    <ListItem disablePadding><ListItemText>- Compleet nieuwe pagina’s maken, zonder bestaande opbouw.</ListItemText></ListItem>
                    <ListItem disablePadding><ListItemText>- We maken geen nieuw design van je website met bijvoorbeeld, een nieuwe huisstijl.</ListItemText></ListItem>
                </List>
            </Box>

            <Box>
                <Card sx={{ minWidth: {sx: 0, md: 250, lg: 375}, textAlign: 'center' }}>
                    <CardContent sx={{mt: '2rem'}}>
                        <Typography variant="h3">Vedr webmaster</Typography>
                        <Typography sx={{ mt: -2.5, mb: 3 }} color={fontColors.grey}>Wij nemen de last van je schouders!</Typography>
                        <Typography className="card-price">€24,99 / per maand</Typography>
                    </CardContent>
                    <CardActions sx={{justifyContent: "center"}}>
                        <Link href={'/contact'}>
                            <Button variant="dark" sx={{margin: 'auto', mb: '2rem'}}>Dit wil ik!</Button>
                        </Link>
                    </CardActions>
                </Card>
            </Box>

        </Box>
    </Box>
)}

export default Package;
