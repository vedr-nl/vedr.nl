import { Box, Typography, useMediaQuery, useTheme } from "@mui/material";
import { title } from "process";
import SimpleCard from "../../components/simpleCard";
import { motion } from "framer-motion";

const ImportantCards = ({ content }: any) => {
  const theme = useTheme();
  const lessThanMd = useMediaQuery(theme.breakpoints.down("md"));

  return (
    <Box sx={{ textAlign: "center", mt: "8rem" }}>
      <Typography variant="h2">Dit vinden wij belangrijk</Typography>

      <Box
        className="container"
        sx={{
          display: "flex",
          maxWidth: "80%",
          margin: "auto",
          flexDirection: { xs: "column", md: "row" },
        }}
      >
        {content.cardContent.map((obj: any, index: number) => {
          return (
            <motion.div
              whileHover={{
                scale: 1.05,
                transition: { duration: 0.3 },
              }}
              key={index}
            >
              {lessThanMd ? (
                <SimpleCard
                  content={{
                    title: obj.title,
                    description: obj.description,
                    order: 0,
                  }}
                />
              ) : (
                <SimpleCard
                  content={{
                    title: obj.title,
                    description: obj.description,
                    order: obj.order,
                  }}
                />
              )}
            </motion.div>
          );
        })}
      </Box>
    </Box>
  );
};

export default ImportantCards;