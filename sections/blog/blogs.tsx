import { Box } from "@mui/material";
import React from "react";
import BlogItem from "../../components/blogItem";
import { motion } from "framer-motion";


export default function Blogs({blogs}:any) {
  console.log(blogs)
  return (
    <Box mt={'-8rem'} width={'70%'} className="container">
    {blogs.map((object:any, index:number) => {
    return (
      <motion.div
        initial={{ y: 50 }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.5,
        }}
      >
        <BlogItem key={index} content={object} index={index} />
      </motion.div>
    );})}
    </Box>
  );
};
