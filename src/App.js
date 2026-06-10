import { useState } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { FaUser } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import "./App.css";

function App() {
  const [submittedValues, setSubmittedValues] = useState(null);

  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
    },

    validationSchema: Yup.object({
      email: Yup.string()
        .required("Email must not be empty.")
        .max(18, "Email must be 18 characters or less.")
        .email("Please enter a valid email."),
    }),

    onSubmit: (values) => {
      setSubmittedValues(values);
    },
  });

  return (
    <div className="App">
      <form onSubmit={formik.handleSubmit}>
        <div className="form-row">
          <label htmlFor="name">
            <FaUser className="icon" />
            Your Name
          </label>

          <input
            id="name"
            name="name"
            type="text"
            onChange={(e) => {
              formik.handleChange(e);
              setSubmittedValues(null);
            }}
            value={formik.values.name}
          />
        </div>

        <p className="message">
          {formik.errors.name
            ? formik.errors.name
            : submittedValues
            ? `Name: ${submittedValues.name}`
            : ""}
        </p>

        <div className="form-row">
          <label htmlFor="email">
            <MdOutlineEmail className="icon" />
            Your E-Mail
          </label>

          <input
            id="email"
            name="email"
            type="text"
            onChange={(e) => {
              formik.handleChange(e);
              setSubmittedValues(null);
            }}
            value={formik.values.email}
          />
        </div>

        <p className="message">
          {formik.errors.email
            ? formik.errors.email
            : submittedValues
            ? `email: ${submittedValues.email}`
            : ""}
        </p>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default App;