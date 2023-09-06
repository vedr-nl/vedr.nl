import { Box } from "@mui/material";
import React from "react";
import BlogItem from "../../components/blogItem";


export default function Blogs({blogs}:any) {
  console.log(blogs)
  return (
    <Box mt={'-8rem'} width={'70%'} className="container">
    {blogs.map((object:any, index:number) => {
    return(
    <BlogItem key={index} content={object} index={index} />
    )})}
    </Box>
  );
};
