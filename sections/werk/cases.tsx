import { Box } from "@mui/material";
import React from "react";
import CaseItem from "../../components/caseItem";


export default function Cases({cases}:any) {
  return (
    <Box mt={'-8rem'} width={'70%'} className="container">
    {cases.map((object:any, index:number) => {
    return(
    <CaseItem key={index} content={object} index={index} />
    )})}
    </Box>
  );
};

