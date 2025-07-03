import {
  Box,
  Button,
  TextField,
  Checkbox,
  FormControlLabel,
  Typography,
  CircularProgress,
} from "@mui/material";
import { useState } from "react";
import { useRouter } from "next/router";
import colors from "../styles/theme/colors";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    const data = { name, email, company, message };

    const res = await fetch("/api/contact", {
      method: "POST",
      headers: {
        Accept: "application/json, text/plain, */*",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (res.status === 200) {
      router.push("/succes");
    } else {
      setIsLoading(false);
      alert(
        "Er ging iets mis.. Probeer opnieuw of contacteer ons op info@vedr.nl"
      );
    }
  };

  return (
    <Box width={{ xs: "90%", sm: "500px", md: "800px" }} mt="6rem" mx="auto">
      <Box
        component="form"
        onSubmit={handleSubmit}
        display="flex"
        flexDirection="column"
        gap={2}
      >
        <legend>
          <Typography variant="h3" textAlign="center">
            Neem contact met ons op
          </Typography>
        </legend>

        <TextField
          id="name"
          label="Naam"
          onChange={(e) => setName(e.target.value)}
          variant="outlined"
          fullWidth
        />

        <TextField
          id="email"
          type="email"
          onChange={(e) => setEmail(e.target.value)}
          required
          label="E-mail"
          variant="outlined"
          fullWidth
        />

        <TextField
          id="company"
          onChange={(e) => setCompany(e.target.value)}
          label="Bedrijf"
          variant="outlined"
          fullWidth
        />

        <TextField
          id="message"
          onChange={(e) => setMessage(e.target.value)}
          required
          label="Bericht"
          variant="outlined"
          fullWidth
          multiline
          rows={4}
        />

        <FormControlLabel
          control={
            <Checkbox
              name="GDPR"
              required
              size="medium"
              sx={{
                color: colors.primary[500],
                "&.Mui-checked": {
                  color: colors.accent[500],
                },
              }}
            />
          }
          label="Ik stem ermee in dat deze website mijn ingediende informatie opslaat, zodat mijn aanvraag behandeld kan worden."
        />

        <Box textAlign="center" mt={2}>
          <Button type="submit" variant="dark">
            Versturen
            {isLoading && (
              <CircularProgress sx={{ ml: "10px" }} size={18} color="inherit" />
            )}
          </Button>
        </Box>
      </Box>
    </Box>
  );
}
