"use client";

import { Box, ButtonBase } from "@mui/material";
import { green } from "@mui/material/colors";
import Image from "next/image";

type PaymentSelector = {
  method: "swish" | "trustly" | null;
  setMethod: (method: "swish" | "trustly") => void;
};

export default function PaymentMethodSelector({
  method,
  setMethod,
}: PaymentSelector) {
  return (
    <Box display="flex" gap={2} mb={2}>
      {/* Swish */}
      <ButtonBase
        onClick={() => setMethod("swish")}
        sx={{
          flex: 1,
          borderRadius: 2,
          border: "2px solid",
          backgroundColor: method === "swish" && green[50],
          borderColor: method === "swish" ? green[400] : "divider",
          p: 1.5,
        }}
      >
        <Image
          src="/images/payment/swish-logo-dark.png"
          alt="Swish"
          width={131}
          height={40}
          style={{ margin: "0 auto", height: 40, width: "auto" }}
        />
      </ButtonBase>

      {/* Trustly */}
      <ButtonBase
        onClick={() => setMethod("trustly")}
        sx={{
          flex: 1,
          borderRadius: 2,
          border: "2px solid",
          backgroundColor: method === "trustly" && green[50],
          borderColor: method === "trustly" ? green[400] : "divider",
          p: 1.5,
        }}
      >
        <Image
          src="/images/payment/trustly-logo-dark.png"
          alt="Trustly"
          width={182}
          height={40}
          style={{ margin: "0 auto", height: 40, width: "auto" }}
        />
      </ButtonBase>
    </Box>
  );
}
