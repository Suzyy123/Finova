import * as Yup from 'yup';
export const RegisterSchema = Yup.object({
    supermarketname: Yup.string()
    .min(2)
    .max(25)
    .required("supermarket name is required"),
    email: Yup.string()
    .email()
    .required("Email is required"),
    password : Yup.string()
    .min(6)
    .required("Password is required"),
    confirmPassword: Yup.string()
    .required("Confim password is required")
    .oneOf([Yup.ref('password')],
    "Password must match")
});
export const LoginSchema = Yup.object({
    email: Yup.string()
    .email()
    .required("Email is required"),
    password: Yup.string()
    .min(6)
    .required("Password is required")
});
