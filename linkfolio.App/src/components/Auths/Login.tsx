import React, { useState } from "react";
import { Modal, Button } from "react-bootstrap";
import { TextField, IconButton } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import { motion } from "framer-motion";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { useNavigate } from "react-router-dom";
import { LoginValidationSchema } from "../../Schemas/LoginValidation";
import { login } from "../utils/Routes";
import { useAppDispatch, useAppSelector } from "../../Redux/hooks";
import { setUserData } from "../../Redux/Slices/UserDataStore";

interface Props {
  open: boolean;
  handleClose: () => void;
  handleSignUpModal: () => void;
}

const Login: React.FC<Props> = ({ open, handleClose, handleSignUpModal }) => {
    const userLoginData = useAppSelector((state) => state.userDataStore);
    const dispatch = useAppDispatch();
  const Navigate = useNavigate();
  // Submit handler
  const handleSubmit = (values: { email: string; password: string }) => {
    console.log("Form Data:", values);

    login(values.email, values.password)
      .then((res) => {
        console.log(res.data);
        const a = dispatch(setUserData(res.data));
        console.log(a);
        handleClose();
        Navigate("/app/overview");
      })
      .catch((e) => console.error(e));
  };

  return (
    <Modal
      show={open}
      onHide={handleClose}
      backdrop="static"
      keyboard={false}
      centered
      contentClassName="rounded-4 shadow-lg border-1"
    >
      {/* Top Right Close Button */}
      <div className="d-flex justify-content-end p-2">
        <IconButton onClick={handleClose}>
          <CloseIcon />
        </IconButton>
      </div>

      {/* Animated Inner Box */}
      <motion.div
        initial={{ opacity: 0, y: -50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="p-4 pt-2"
      >
        <h3 className="fw-bold text-center mb-2">Welcome Back 😁</h3>
        <p className="text-muted text-center mb-4">
          Login to your <strong>LinkFolio</strong> account
        </p>

        <Formik
          initialValues={{ email: "", password: "" }}
          validationSchema={LoginValidationSchema}
          onSubmit={(values) => handleSubmit(values)}
        >
          {({ errors, touched }) => (
            <Form>
              {/* Email */}
              <div className="mb-3">
                <Field
                  as={TextField}
                  fullWidth
                  name="email"
                  label="Email"
                  type="email"
                  variant="outlined"
                  size="small"
                  error={touched.email && Boolean(errors.email)}
                  helperText={<ErrorMessage name="email" />}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "20px",
                    },
                  }}
                />
              </div>

              {/* Password */}
              <div className="mb-3">
                <Field
                  as={TextField}
                  fullWidth
                  name="password"
                  label="Password"
                  type="password"
                  variant="outlined"
                  size="small"
                  error={touched.password && Boolean(errors.password)}
                  helperText={<ErrorMessage name="password" />}
                  sx={{
                    "& .MuiOutlinedInput-root": {
                      borderRadius: "20px",
                    },
                  }}
                />
              </div>
              <div className="text-center" style={{ fontSize: "14px" }}>
                Don't have an account?{" "}
                <Button
                  variant="link"
                  onClick={handleSignUpModal}
                  className="p-0 m-0 align-baseline link-primary link-offset-2 link-underline-opacity-25 link-underline-opacity-100-hover"
                >
                  Sign up
                </Button>
              </div>
              {/* Buttons */}
              <div className="d-flex justify-content-end gap-2 mt-4">
                <Button
                  variant="primary"
                  className="px-5 py-2 rounded w-100"
                  type="submit"
                >
                  Login
                </Button>
              </div>
            </Form>
          )}
        </Formik>
      </motion.div>
    </Modal>
  );
};

export default Login;
