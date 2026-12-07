import React, { useState } from "react";
import {
  Alert,
  Box,
  Button,
  Container,
  Divider,
  FormControl,
  FormHelperText,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography
} from "@mui/material";
import BuildOutlinedIcon from "@mui/icons-material/BuildOutlined";
import SendOutlinedIcon from "@mui/icons-material/SendOutlined";

const initialForm = {
  fullName: "",
  email: "",
  phone: "",
  location: "",
  category: "",
  priority: "Normal",
  description: "",
  preferredDate: ""
};

export default function RepairRequestForm() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: ""
    }));
  };

  const validate = () => {
    const newErrors = {};

    if (!form.fullName.trim())
      newErrors.fullName = "Name is required";

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      newErrors.email = "Enter a valid email address";

    if (!form.phone.trim())
      newErrors.phone = "Phone number is required";

    if (!form.location.trim())
      newErrors.location = "Location is required";

    if (!form.category)
      newErrors.category = "Please select a repair category";

    if (!form.description.trim() || form.description.trim().length < 10)
      newErrors.description = "Please describe the issue (at least 10 characters)";

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0)
      return;

    // Your Slack integration can go here later.
    console.log("Repair Request:", form);

    setSubmitted(true);
  };

  if (submitted) {
    return (
      <Container maxWidth="sm" sx={{ py: 8 }}>
        <Paper elevation={0} sx={{ p: 4, textAlign: "center" }}>
          <Typography variant="h4" color="success.main" gutterBottom>
            Request Submitted!
          </Typography>

          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Your repair request has been recorded.
          </Typography>

          <Button
            variant="contained"
            onClick={() => {
              setForm(initialForm);
              setSubmitted(false);
              setErrors({});
            }}
          >
            Submit Another Request
          </Button>
        </Paper>
      </Container>
    );
  }

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f5f7fa", py: 5 }}>
      <Container maxWidth="md">

        <Box sx={{ mb: 3 }}>
          <Stack direction="row" spacing={1.5} alignItems="center">
            <BuildOutlinedIcon color="primary" fontSize="large" />

            <Typography variant="h5" fontWeight={700}>
              Maintenance Portal
            </Typography>
          </Stack>

          <Typography variant="h4" fontWeight={700} sx={{ mt: 3 }}>
            Repair Request
          </Typography>

          <Typography color="text.secondary" sx={{ mt: 1 }}>
            Please complete the form below to request a repair.
          </Typography>
        </Box>

        <Paper
          elevation={0}
          sx={{
            p: { xs: 2.5, sm: 4 },
            border: "1px solid #e2e8f0",
            borderRadius: 2
          }}
        >
          <Box component="form" onSubmit={handleSubmit} noValidate>

            <Typography variant="h6" fontWeight={600} gutterBottom>
              Contact Information
            </Typography>

            <Stack spacing={2} sx={{ mt: 2 }}>
              <TextField
                label="Full Name"
                name="fullName"
                value={form.fullName}
                onChange={handleChange}
                error={!!errors.fullName}
                helperText={errors.fullName}
                required
                fullWidth
              />

              <TextField
                label="Email Address"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                error={!!errors.email}
                helperText={errors.email}
                required
                fullWidth
              />

              <TextField
                label="Phone Number"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                error={!!errors.phone}
                helperText={errors.phone}
                required
                fullWidth
              />

              <TextField
                label="Building / Location / Unit"
                name="location"
                placeholder="Example: Building A, Unit 204"
                value={form.location}
                onChange={handleChange}
                error={!!errors.location}
                helperText={errors.location}
                required
                fullWidth
              />
            </Stack>

            <Divider sx={{ my: 4 }} />

            <Typography variant="h6" fontWeight={600} gutterBottom>
              Repair Information
            </Typography>

            <Stack spacing={2.5} sx={{ mt: 2 }}>

              <FormControl fullWidth error={!!errors.category}>
                <InputLabel>Repair Category *</InputLabel>

                <Select
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  label="Repair Category *"
                >
                  <MenuItem value="Plumbing">Plumbing</MenuItem>
                  <MenuItem value="Electrical">Electrical</MenuItem>
                  <MenuItem value="Heating / Cooling">Heating / Cooling</MenuItem>
                  <MenuItem value="Appliances">Appliances</MenuItem>
                  <MenuItem value="Doors / Windows">Doors / Windows</MenuItem>
                  <MenuItem value="Furniture">Furniture</MenuItem>
                  <MenuItem value="General Maintenance">General Maintenance</MenuItem>
                  <MenuItem value="Other">Other</MenuItem>
                </Select>

                {errors.category && (
                  <FormHelperText>{errors.category}</FormHelperText>
                )}
              </FormControl>

              <FormControl fullWidth>
                <InputLabel>Priority</InputLabel>

                <Select
                  name="priority"
                  value={form.priority}
                  onChange={handleChange}
                  label="Priority"
                >
                  <MenuItem value="Low">Low</MenuItem>
                  <MenuItem value="Normal">Normal</MenuItem>
                  <MenuItem value="Urgent">Urgent</MenuItem>
                  <MenuItem value="Emergency">Emergency</MenuItem>
                </Select>
              </FormControl>

              <TextField
                label="Describe the Problem"
                name="description"
                value={form.description}
                onChange={handleChange}
                error={!!errors.description}
                helperText={errors.description || "Please provide as much detail as possible."}
                multiline
                minRows={5}
                required
                fullWidth
              />

              <TextField
                label="Preferred Repair Date"
                name="preferredDate"
                type="date"
                value={form.preferredDate}
                onChange={handleChange}
                InputLabelProps={{ shrink: true }}
                fullWidth
              />

            </Stack>

            <Alert severity="info" sx={{ mt: 3 }}>
              Please provide accurate contact information so our team
              can follow up regarding your request.
            </Alert>

            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
              endIcon={<SendOutlinedIcon />}
              sx={{ mt: 3, py: 1.5 }}
            >
              Submit Repair Request
            </Button>

          </Box>
        </Paper>
      </Container>
    </Box>
  );
}
