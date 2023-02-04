import { Box } from "@mui/material";
import React from "react";
import CaseItem from "../../components/caseItem";


export default function Cases({content, cases}:any) {
  return (
    <Box mt={'-8rem'} width={'70%'}>
    {cases.map((object:any, index:number) => {
    return(
    <CaseItem content={object} index={index} />
    )})}
    </Box>
  );
};

