import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";

const Hero = ({ content }: any) => {
  return (
    <Box className="title-box">
      <motion.div
        initial={{ y: -30 }}
        animate={{ y: 20 }}
        transition={{ type: "spring", stiffness: 200, duration: 1 }}
      >
        <Typography
          sx={{
            mb: "1rem",
            fontSize: { xs: "24px", lg: "32px" },
            maxWidth: { xs: "70%", md: "80%", lg: "850px" },
            lineHeight: 1.5,
            margin: "auto",
          }}
        >
          {content.title}
        </Typography>
      </motion.div>
    </Box>
  );
};

export default Hero;
