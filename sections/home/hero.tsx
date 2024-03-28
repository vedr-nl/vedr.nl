import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";

const Hero = ({ content }: any) => {
  return (
    <motion.div
      initial={{ y: -30 }}
      animate={{ y: 20 }}
      transition={{ type: "spring", stiffness: 200, duration: 1 }}
    >
      <Box className="title-home-box">
        <Typography
          variant="h1"
          sx={{
            mb: "1rem",
            maxWidth: { xs: "80%", md: "80%", lg: "70%" },
            margin: "auto",
          }}
        >
          {content.title}
        </Typography>
        <Typography variant="subtitle1">{content.underTitle}</Typography>
      </Box>
    </motion.div>
  );
};

export default Hero;
