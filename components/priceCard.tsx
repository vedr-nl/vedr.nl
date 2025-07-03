import {
  Box,
  Button,
  Collapse,
  ListItem,
  ListItemText,
  Typography,
} from "@mui/material";
import React, { useState } from "react";
import { CornerRightDown } from "lucide-react";

export default function PriceCard({ content }: any) {
  const [checked, setChecked] = useState(false);
  const handleChange = () => {
    setChecked((prev) => !prev);
  };

  return (
    <Box
      className="simple-card-component"
      sx={{
        textAlign: "center",
        width: { xs: "100%", md: "33.3%" },
        m: { xs: "0px", md: "10px" },
        mb: { xs: "20px", md: "0px" },
      }}
    >
      <Typography variant="h3" sx={{ mb: "1rem" }}>
        {content.title}
      </Typography>
      <Typography
        margin="auto"
        sx={{ width: { xs: "100%", md: "85%" } }}
        fontSize={"90%"}
      >
        {content.description}
      </Typography>
      <Typography fontWeight={600} fontSize={"120%"} mt={"1.5rem"}>
        € {content.price} / per maand
      </Typography>

      <Box
        margin="auto"
        sx={{ width: { xs: "100%", md: "80%" } }}
        my={"1.5rem"}
      >
        {content.primarySpecifications.map((item: any) => (
          <ListItem
            className="list-item"
            sx={{ height: "3rem" }}
            key={item.name}
          >
            {item.icon}
            <ListItemText
              primaryTypographyProps={{ fontSize: { xs: "12px", sm: "14px" } }}
              primary={item.name}
              sx={{ ml: 1 }}
            />
          </ListItem>
        ))}
      </Box>

      <Button variant="dark">Dit wil ik</Button>
      <br />
      <Button variant="text" onClick={handleChange} sx={{ mt: "8px" }}>
        <Typography fontSize={"14px"}>
          Klik voor de technische specificaties
          <CornerRightDown size={20} />
        </Typography>
      </Button>

      <Collapse in={checked}>
        <Box
          margin="auto"
          sx={{ width: { xs: "100%", md: "80%" } }}
          my={"1.5rem"}
        >
          {content.secondarySpecifications.map((item: any) => (
            <ListItem
              className="list-item"
              sx={{ height: "3rem" }}
              key={item.name}
            >
              {item.icon}
              <ListItemText
                primaryTypographyProps={{
                  fontSize: { xs: "12px", sm: "14px" },
                }}
                primary={item.name}
                sx={{ ml: 1 }}
              />
            </ListItem>
          ))}
        </Box>
      </Collapse>
    </Box>
  );
}
