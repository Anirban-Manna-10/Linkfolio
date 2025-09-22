// SignUpPage.tsx
import React from "react";
import {
  Row,
  Col,
  Button,
  Form,
  Card,
  CloseButton,
  Modal,
} from "react-bootstrap";
import { useFormik } from "formik";
import TextField from "@mui/material/TextField";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import "bootstrap/dist/css/bootstrap.min.css";
import { SignUpValidation } from "../../Schemas/SignUpValidation";
import { motion } from "framer-motion";

interface props {
  handleClose: () => void;
  open: boolean;
}

const SignUpPage: React.FC<props> = ({ handleClose, open }) => {
  const formik = useFormik({
    initialValues: {
      fullName: "",
      address: "",
      dob: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
    validationSchema: SignUpValidation,
    onSubmit: (values) => {
      console.log("Form Data:", values);
      alert("Sign Up Successful!");
    },
  });

  return (
    <Modal
      show={open}
      onHide={handleClose}
      backdrop="static"
      keyboard={false}
      centered
      size="xl"
    >
      <Row className="align-items-center shadow-lg rounded-4 overflow-hidden">
        {/* Left Side with Image */}
        <Col
          md={6}
          className="d-none d-md-flex justify-content-center align-items-center rounded-4"
          style={{
            background:
              "url('https://images.unsplash.com/photo-1497215728101-856f4ea42174?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D') center/cover no-repeat",
            minHeight: "600px",
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: -50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4 }}
            // className="p-4 pt-2"
          >
            <div
              style={{
                background: "rgba(0,0,0,0.5)",
                padding: "2rem",
                borderRadius: "12px",
                color: "white",
                textAlign: "center",
              }}
            >
              <h2 className="fw-bold">Join Us Today 🚀</h2>
              <p>
                Create an account to unlock all features and enjoy a modern
                experience.
              </p>
            </div>
          </motion.div>
        </Col>

        {/* Right Side Form */}
        <Col
          xs={12}
          md={6}
          className="p-4"
          style={{
            background: "rgba(255,255,255,0.9)",
            backdropFilter: "blur(15px)",
            position: "relative",
          }}
        >
          <Card className="border-0" style={{ background: "transparent" }}>
            {/* 🔹 Close Button */}
            <div style={{ position: "absolute", top: "15px", right: "15px" }}>
              <CloseButton onClick={() => handleClose()} />
            </div>

            <Card.Body>
              <h3 className="text-center mb-4 fw-bold">Create Account</h3>

              <Form noValidate onSubmit={formik.handleSubmit}>
                {/* Full Name */}
                <TextField
                  fullWidth
                  id="fullName"
                  name="fullName"
                  label="Full Name"
                  variant="outlined"
                  margin="normal"
                  value={formik.values.fullName}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.fullName && Boolean(formik.errors.fullName)
                  }
                  helperText={formik.touched.fullName && formik.errors.fullName}
                />

                {/* Address */}
                <TextField
                  fullWidth
                  id="address"
                  name="address"
                  label="Address"
                  variant="outlined"
                  margin="normal"
                  value={formik.values.address}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.address && Boolean(formik.errors.address)
                  }
                  helperText={formik.touched.address && formik.errors.address}
                />

                {/* DOB */}
                <TextField
                  fullWidth
                  id="dob"
                  name="dob"
                  type="date"
                  label="Date of Birth"
                  variant="outlined"
                  margin="normal"
                  InputLabelProps={{ shrink: true }}
                  value={formik.values.dob}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={formik.touched.dob && Boolean(formik.errors.dob)}
                  helperText={formik.touched.dob && formik.errors.dob}
                />

                {/* Password */}
                <TextField
                  fullWidth
                  id="password"
                  name="password"
                  label="Password"
                  type="password"
                  variant="outlined"
                  margin="normal"
                  value={formik.values.password}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.password && Boolean(formik.errors.password)
                  }
                  helperText={formik.touched.password && formik.errors.password}
                />

                {/* Confirm Password */}
                <TextField
                  fullWidth
                  id="confirmPassword"
                  name="confirmPassword"
                  label="Confirm Password"
                  type="password"
                  variant="outlined"
                  margin="normal"
                  value={formik.values.confirmPassword}
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  error={
                    formik.touched.confirmPassword &&
                    Boolean(formik.errors.confirmPassword)
                  }
                  helperText={
                    formik.touched.confirmPassword &&
                    formik.errors.confirmPassword
                  }
                />

                {/* Terms */}
                <FormControlLabel
                  control={
                    <Checkbox
                      id="terms"
                      name="terms"
                      color="primary"
                      checked={formik.values.terms}
                      onChange={formik.handleChange}
                    />
                  }
                  label="I agree to the Terms and Conditions"
                />
                {formik.touched.terms && formik.errors.terms && (
                  <div className="text-danger small">{formik.errors.terms}</div>
                )}

                {/* Submit */}
                <Button
                  type="submit"
                  className="w-100 mt-3"
                  variant="primary"
                  size="lg"
                  disabled={!formik.isValid || formik.isSubmitting}
                >
                  Sign Up
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Modal>
  );
};

export default SignUpPage;
