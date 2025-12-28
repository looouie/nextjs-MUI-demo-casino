"use client";

import PaymentMethodSelector from "@/components/PaymentMethodSelector";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Tab,
  Tabs,
  TextField,
  Typography,
} from "@mui/material";
import { grey } from "@mui/material/colors";
import { useState } from "react";

export default function PaymentPage() {
  const [method, setMethod] = useState<"swish" | "trustly" | null>("swish");
  const [amount, setAmount] = useState<number | "">("");
  const [modalOpen, setModalOpen] = useState(false);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [amountError, setAmountError] = useState<string | null>(null);

  const isDeposit = activeTab === 0;

  const selectorType = isDeposit ? "deposit" : "withdraw";
  const buttonLabel = isDeposit ? "Deposit with " : "Withdraw with ";

  const heading = isDeposit
    ? "Choose payment method"
    : "Choose withdrawal method";

  const onSubmitHandler = () => {
    setLoading(true);
    setSuccess(false);

    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setAmount("");
      setMethod(null);
    }, 2500);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!amount || amount <= 0) {
      setAmountError("Amount has to be greater than 0");
      return;
    }

    setAmountError(null);
    setModalOpen(true);
  };

  const onModalClose = () => {
    setModalOpen(false);
    setSuccess(false);
    setLoading(false);
  };

  return (
    <>
      <div className="max-w-6xl w-full mx-auto mt-10 bg-slate-50 shadow rounded-2xl">
        <div className="max-w-md w-full mx-auto p-10">
          {/* Tabs */}
          <Tabs
            value={activeTab}
            onChange={(_, v) => setActiveTab(v)}
            centered
            textColor="primary"
            indicatorColor="primary"
            sx={(theme) => ({
              "& .MuiTab-root": {
                color: grey[600], // inactive
                fontWeight: 500,
              },
              "& .Mui-selected": {
                color: theme.palette.primary.main, // active
              },
            })}
          >
            <Tab label="Deposit" />
            <Tab label="Withdraw" />
          </Tabs>

          {/* Payment selector and amount field */}
          <Box mt={4} className="flex justify-center flex-col gap-2">
            <Typography variant="h6" mb={2} color="primary">
              {heading}
            </Typography>

            <PaymentMethodSelector
              method={method}
              setMethod={setMethod}
              type={selectorType}
            />

            {method && (
              <Box
                component="form"
                onSubmit={handleFormSubmit}
                mt={3}
                display="flex"
                flexDirection="column"
                gap={2}
              >
                <TextField
                  type="number"
                  label="Amount"
                  placeholder="Enter amount"
                  value={amount}
                  onChange={(e) =>
                    setAmount(e.target.value ? Number(e.target.value) : "")
                  }
                  color="primary"
                  fullWidth
                  sx={{
                    "& .MuiInputLabel-root": {
                      color: "#9ca3af",
                    },
                    "& .MuiInputLabel-root.Mui-focused": {
                      color: "#8b5cf6",
                    },
                    "& .MuiOutlinedInput-root fieldset": {
                      borderColor: "#d1d5db",
                    },
                    "& .MuiOutlinedInput-root:hover fieldset": {
                      borderColor: "#9ca3af",
                    },
                    "& .MuiOutlinedInput-root.Mui-focused fieldset": {
                      borderColor: "#8b5cf6",
                    },
                    "& .MuiInputBase-input": {
                      color: "#111827",
                    },
                    "& .MuiInputBase-input::placeholder": {
                      color: "#6b7280",
                      opacity: 1,
                    },
                  }}
                />

                {amountError && <Alert severity="error">{amountError}</Alert>}

                <Button
                  type="submit"
                  variant="contained"
                  color="primary"
                  size="large"
                >
                  {buttonLabel}
                  {method.charAt(0).toUpperCase() + method.slice(1)}
                </Button>
              </Box>
            )}
          </Box>
        </div>
      </div>

      {/* Confirmation Dialog */}
      <Dialog open={modalOpen} onClose={onModalClose} maxWidth="xs" fullWidth>
        {loading ? (
          <>
            <DialogTitle>Processing...</DialogTitle>
            <DialogContent>
              <Box
                display="flex"
                flexDirection="column"
                alignItems="center"
                py={4}
              >
                <CircularProgress />
                <Typography mt={2} fontWeight="bold">
                  Please wait
                </Typography>
              </Box>
            </DialogContent>
          </>
        ) : success ? (
          <>
            <DialogTitle>Success!</DialogTitle>
            <DialogContent>
              <Box
                display="flex"
                flexDirection="column"
                alignItems="center"
                py={4}
              >
                <CheckCircleIcon color="success" fontSize="large" />
                <Typography mt={2} fontWeight="bold">
                  Transaction completed
                </Typography>
              </Box>
            </DialogContent>
            <DialogActions>
              <Button
                variant="contained"
                color="success"
                onClick={onModalClose}
              >
                Close
              </Button>
            </DialogActions>
          </>
        ) : (
          <>
            <DialogTitle>Confirm Payment</DialogTitle>
            <DialogContent>
              <Typography>
                You are about to <strong>{selectorType}</strong>{" "}
                <strong>{amount}</strong> using{" "}
                <strong>{method?.toUpperCase()}</strong>.
              </Typography>
            </DialogContent>
            <DialogActions>
              <Button onClick={onModalClose}>Cancel</Button>
              <Button
                variant="contained"
                color="success"
                onClick={onSubmitHandler}
              >
                Confirm
              </Button>
            </DialogActions>
          </>
        )}
      </Dialog>
    </>
  );
}
