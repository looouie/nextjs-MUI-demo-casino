"use client";

import footerText from "@/_i18n/en/footer.json";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Typography,
} from "@mui/material";
import { grey } from "@mui/material/colors";
import Image from "next/image";
import { useState } from "react";

export default function Footer() {
  const [activeIndexes, setActiveIndexes] = useState<Set<number>>(new Set());

  const handleClick = (index: number) => {
    const newSet = new Set(activeIndexes);
    if (newSet.has(index)) {
      newSet.delete(index);
    } else {
      newSet.add(index);
    }
    setActiveIndexes(newSet);
  };

  return (
    <div className="my-10 w-full max-w-6xl rounded-xl">
      {footerText.sections.map((item, index) => (
        <Accordion
          key={index}
          expanded={activeIndexes.has(index)}
          onChange={() => handleClick(index)}
          sx={{
            backgroundColor: "transparent",
            boxShadow: "none",
            color: grey[50],
            "&::before": { display: "none" },
            "&:hover": { backgroundColor: "rgba(255,255,255,0.03)" },
          }}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon sx={{ color: grey[50] }} />}
          >
            <Typography fontWeight="bold">{item.title}</Typography>
          </AccordionSummary>

          <AccordionDetails>
            <p className="mb-2 text-justify">{item.content}</p>
          </AccordionDetails>
        </Accordion>
      ))}

      <div className="flex justify-center gap-4 sm:gap-10 mt-10">
        <Image
          src="/images/payment/swish-logo-light.png"
          width={131}
          height={40}
          alt="swish"
          className="h-8 w-auto sm:h-10"
        />
        <Image
          src="/images/payment/trustly-logo-light.png"
          width={184}
          height={40}
          alt="trustly"
          className="h-8 w-auto sm:h-10"
        />
      </div>
    </div>
  );
}
