import * as yup from "yup";

export const loginSchema = yup.object().shape({
  email: yup
    .string()
    .email("Invalid email")
    .min(6, "Min 6 characters")
    .max(50, "Max 50 characters")
    .required("Email is required"),
  password: yup.string().required("Password is required"),
});


export const contactFormSchema = yup.object().shape({
  first: yup.string()
    .required("First name is required")
    .min(2, "First name must be at least 2 characters")
    .max(50, "First name must not exceed 50 characters"),

  last: yup.string()
    .required("Last name is required")
    .min(2, "Last name must be at least 2 characters")
    .max(50, "Last name must not exceed 50 characters"),

  email: yup.string()
    .required("Email is required")
    .email("Please enter a valid email address"),

  phone: yup.string()
    .required("Phone number is required")
    .matches(/^[0-9]{10}$/, "Please enter a valid 10-digit phone number"),

  message: yup.string()
    .required("Message is required")
    .min(10, "Message must be at least 10 characters")
    .max(500, "Message must not exceed 500 characters"),
});