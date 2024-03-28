import { Box } from "@mui/material";
import React from "react";
import CaseItem from "../../components/caseItem";
import { motion } from "framer-motion";

export default function Cases({ cases }: any) {
  return (
    <Box mt={"-8rem"} width={"70%"} className="container">
      {cases.map((object: any, index: number) => {
        return (
          <motion.div
            initial={{ y: 50 }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.5,
            }}
          >
            <CaseItem key={index} content={object} index={index} />
          </motion.div>
        );
      })}
    </Box>
  );
};

