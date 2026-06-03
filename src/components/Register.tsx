import React, { useState } from "react";
import { useFormik } from "formik";
import { Link,  useNavigate } from "react-router-dom";
import authImage from "../assets/authentication.png";

import { doCreateUserWithEmailAndPassword } from "../firebase/Auth";
import { RegisterSchema } from "../validation/formik";

const Register = () => {
  const [isRegistering, setIsRegistering] = useState(false);
  const navigate = useNavigate();

  const { values, handleChange, handleBlur, handleSubmit, errors, touched, resetForm } = useFormik({
  initialValues: {
    supermarketname: "",
    email: "",
    phone: "",
    address: "",
    password: "",
    confirmPassword: "",
  },
  validationSchema: RegisterSchema,
  onSubmit: async (formValues) => { // formValues here contains all your fields
    if (isRegistering) return;
    setIsRegistering(true);

    try {
      // Pass email, password, AND the whole formValues object
      await doCreateUserWithEmailAndPassword(
        formValues.email, 
        formValues.password, 
        formValues
      );

        
      alert("Registration successful ✅");

      resetForm();

    // 🔥 REDIRECT TO HOME / DASHBOARD
      navigate("/landing/grid"); // or "/home" or "/dashboard"
    } catch (error: any) {
      console.error("Submit Error:", error);
      alert(error.message);
    } finally {
      setIsRegistering(false);
    }
  },
});
  return (
    <div className="flex w-full h-screen bg-gray-50">
      <div className="flex w-full lg:w-1/2 items-center justify-center">        <form
          onSubmit={handleSubmit}
          className="bg-white px-10 py-5 rounded-3xl border-2 border-gray-100 w-[450px] space-y-4"
        >
          <h1 className="text-4xl font-semibold">Register</h1>
          <p className="font-medium text-gray-500">Please enter your details</p>

          <div>
            <label className="text-lg font-medium">Supermarket Name</label>
            <input
              type="text"
              name="supermarketname"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.supermarketname}
              className="w-full border-2 border-gray-100 rounded-xl p-3 mt-1"
            />
            {touched.supermarketname && errors.supermarketname && (
              <div className="text-red-500 text-sm">{errors.supermarketname}</div>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="text-lg font-medium">Email</label>
            <input
              type="email"
              name="email"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.email}
              className="w-full border-2 border-gray-100 rounded-xl p-3 mt-1"
            />
            {touched.email && errors.email && <div className="text-red-500 text-sm">{errors.email}</div>}
          </div>

          {/* Phone + Address */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-lg font-medium">Phone</label>
              <input
                type="text"
                name="phone"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.phone}
                className="w-full border-2 border-gray-100 rounded-xl p-3 mt-1"
              />
              {touched.phone && errors.phone && <div className="text-red-500 text-sm">{errors.phone}</div>}
            </div>
            <div>
              <label className="text-lg font-medium">Address</label>
              <input
                type="text"
                name="address"
                onChange={handleChange}
                onBlur={handleBlur}
                value={values.address}
                className="w-full border-2 border-gray-100 rounded-xl p-3 mt-1"
              />
              {touched.address && errors.address && <div className="text-red-500 text-sm">{errors.address}</div>}
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="text-lg font-medium">Password</label>
            <input
              type="password"
              name="password"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.password}
              className="w-full border-2 border-gray-100 rounded-xl p-3 mt-1"
            />
            {touched.password && errors.password && <div className="text-red-500 text-sm">{errors.password}</div>}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="text-lg font-medium">Confirm Password</label>
            <input
              type="password"
              name="confirmPassword"
              onChange={handleChange}
              onBlur={handleBlur}
              value={values.confirmPassword}
              className="w-full border-2 border-gray-100 rounded-xl p-3 mt-1"
            />
            {touched.confirmPassword && errors.confirmPassword && (
              <div className="text-red-500 text-sm">{errors.confirmPassword}</div>
            )}
          </div>
          <button
            type="submit"
            disabled={isRegistering}
            className={`w-full py-3 rounded-xl font-medium text-white transition ${
              isRegistering ? "bg-gray-400" : "bg-violet-500 hover:bg-violet-600"
            }`}
          >
            {isRegistering ? "Registering..." : "Register"}
          </button>
          <p className="text-center font-medium text-gray-500">
            Already have an account?
            <Link to="/login" className="text-violet-500 ml-2 hover:underline">Login</Link>
          </p>
        </form>
      </div>

      <div className="hidden lg:flex w-1/2 items-center justify-center bg-gray-100">
        <img src={authImage} alt="Auth" className="w-[100%] max-w-xl object-contain" />
      </div>
    </div>
  );
};

export default Register;