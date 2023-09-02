import { Box, Button, Grid, TextField, Checkbox, FormControlLabel, Typography, CircularProgress } from "@mui/material";
import { useState } from "react";
import { useRouter } from 'next/router'

import colors from "../styles/theme/colors";

export default function ContactForm() {

    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [company, setCompany] = useState('')
    const [message, setMessage] = useState('')
    const [isLoading, setIsLoading] = useState(false)

    let router= useRouter()

    const handleSubmit = async (e:any) => { 
        e.preventDefault()
        setIsLoading(true)
        let data = {
            name,
            email,
            company,
            message
        }
        
        await fetch('/api/contact', {
            method: 'POST',
            headers: {
              'Accept': 'application/json, text/plain, */*',
              'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
          }).then((res) => {
            if (res.status === 200) {
                router.push('/succes')
            } else {
                setIsLoading(false)
                alert("Er ging iets mis.. Probeer opnieuw of contacteer ons op info@vedr.nl")
            }
          })
    }

    return (
        <Box width={{xs: '90%', sm: '500px', md: '800px'}} mt={'6rem'}>

            <Box component="form" onSubmit={(e)=>{handleSubmit(e)}} >
                <legend><Typography variant="h3" textAlign={'center'}>Neem contact met ons op</Typography></legend>
                <Grid container direction="row" alignItems="flex-start" justifyContent="center">
                    <Grid container spacing={1}>
                        <Grid item xs={12}>
                            <TextField id="name" label="Naam" onChange={(e)=>{setName(e.target.value)}} variant="outlined" fullWidth/>
                        </Grid>
                        <Grid item xs={12}>
                            <TextField id="email" type={'email'} onChange={(e)=>{setEmail(e.target.value)}} required label="E-mail" variant="outlined" fullWidth/>
                        </Grid>
                        <Grid item xs={12}>
                            <TextField id="company" onChange={(e)=>{setCompany(e.target.value)}} label="Bedrijf" variant="outlined" fullWidth/>
                        </Grid>
                        <Grid item xs={12}>
                            <TextField id="message" onChange={(e)=>{setMessage(e.target.value)}} required label="Bericht" variant="outlined" fullWidth multiline rows={4} />
                        </Grid>
                        <Grid item xs={12}>
                            <FormControlLabel
                                control={
                                <Checkbox name="GDPR" required size="medium"
                                sx={{
                                    color: colors.primary[500],
                                    '&.Mui-checked': {
                                    color: colors.accent[500],
                                    },
                                }}/>
                                }
                                label="Ik stem ermee in dat deze website mijn ingediende informatie opslaat, zodat mijn aanvraag behandeld kan worden."
                            />
                        </Grid>  
                    </Grid>
                </Grid>

                <Grid container direction="row" alignItems="center" justifyContent="center" mt={'1.5rem'}>
                    <Grid>
                        <Grid item xs={12}>
                            <Button type="submit" variant="dark">
                                Versturen 
                                {isLoading == true ? <CircularProgress sx={{ml: '10px'}} size={18} color="inherit"/> : <div></div>}
                            </Button>
                        </Grid>
                    </Grid>

                </Grid>
            </Box>

        </Box>








)}