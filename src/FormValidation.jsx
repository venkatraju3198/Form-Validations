import React, { useState } from "react";

const FormValidation = () => {
  let [formdata, setFormdata] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    url: "",
    digits: "",
    number: "",
    alphanumeric: "",
    textarea: "",
  });

  let {
    email,
    password,
    confirmPassword,
    url,
    digits,
    numbers,
    alphanumeric,
    textarea,
  } = formdata;

  let [errors, setErrors] = useState({});
  let handleChange = (e) => {
    let { name, value } = e.target;
    setFormdata({ ...formdata, [name]: value });
  };

  let mandatory = "This field is mandatory";
  let handleSubmit = (e) => {
    e.preventDefault();

    let validationErrors = {};
    const emailPattern = /\S+@\S+\.\S+/;
    if (email === "") {
      validationErrors.email = "This field is mandatory";
    } else if (!emailPattern.test(email)) {
      validationErrors.email = "Enter valid email";
    }

    const passwordPattern =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (password === "") {
      validationErrors.password = "This field is mandatory";
    } else if (!passwordPattern.test(password)) {
      validationErrors.password =
        "Enter valid Password \n pasword must contain min length 8 \n should contain an uppercase \n should contain lowercase \n should contain a number \n should contain a special character [@$!%*?&]";
    }

    if (confirmPassword === "") {
      validationErrors.confirmPassword = "This field is mandatory";
    } else if (password !== confirmPassword) {
      validationErrors.confirmPassword = "Not matching with password";
    }

    let urlPattern =
      /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([\/\w .-]*)*\/?$/;

    if (url === "") {
      validationErrors.url = mandatory;
    } else if (!urlPattern.test(url)) {
      validationErrors.url = "Enter the Url correctly";
    }

    let digitsPattern = /^[0-9]+$/;
    if (digits === "") {
      validationErrors.digits = mandatory;
    } else if (!digitsPattern.test(digits)) {
      validationErrors.digits = "Enter valid Digits";
    }

    let numbersPattern = /^-?\d+(?:\.\d+)?$/;
    if (numbers === "") {
      validationErrors.numbers = mandatory;
    } else if (!numbersPattern.test(pattern)) {
      validationErrors.numbers = "Enter valid numbers";
    }

    let alphanumericPattern = /^[a-zA-Z0-9]+$/;
    if (alphanumeric === "") {
      validationErrors.alphanumeric = mandatory;
    } else if (!alphanumericPattern.test(alphanumeric)) {
      validationErrors.alphanumeric = "Enter valid Alphanumeric values";
    }

    if (textarea === "") {
      validationErrors.textarea = mandatory;
    }

    setErrors(validationErrors);
  };

  let handleCancel = (e) => {
    e.preventDefault();
    setFormdata({
      email: "",
      password: "",
      confirmPassword: "",
      url: "",
      digits: "",
      number: "",
      alphanumeric: "",
      textarea: "",
    });
  };
  return (
    <>
      <form className="w-1/4 ml-4">
        <legend className="text-3xl text-red-800 font-bold ">
          Form Validation
        </legend>
        <section className="p-1 my-1">
          <label>Email</label>
          <div>
            <input
              type="text"
              name="email"
              value={email}
              placeholder="Enter the email"
              className="border p-1 w-full rounded mt-1 bg-slate-50"
              onChange={handleChange}
            />
            <div className="text-red-500">
              {errors.email && <span>{errors.email}</span>}
            </div>
          </div>
        </section>
        <section className="p-1 my-1">
          <label>Password</label>
          <div>
            <input
              type="text"
              name="password"
              value={password}
              placeholder="Enter password"
              className="border w-full p-1 mt-1 bg-slate-50 rounded"
              onChange={handleChange}
            />
            <div className="text-red-500">
              {errors.password && <span>{errors.password}</span>}
            </div>
          </div>
        </section>
        <section className="p-1 my-1">
          <label>Confirm Password</label>
          <div>
            <input
              type="text"
              name="confirmPassword"
              value={confirmPassword}
              placeholder="Confirm password"
              className="border w-full p-1 mt-1 bg-slate-50 rounded"
              onChange={handleChange}
            />
            <div className="text-red-500">{errors.confirmPassword}</div>
          </div>
        </section>
        <section className="p-1 my-1">
          <label>URL</label>
          <div>
            <input
              type="text"
              name="url"
              value={url}
              placeholder="enter url"
              className="border w-full p-1 mt-1 bg-slate-50 rounded"
              onChange={handleChange}
            />
            <div className="text-red-500">{errors.url}</div>
          </div>
        </section>
        <section className="p-1 my-1">
          <label>Digits</label>
          <div>
            <input
              type="text"
              name="digits"
              value={digits}
              placeholder="Enter Didgits"
              className="border w-full p-1 mt-1 bg-slate-50 rounded"
              onChange={handleChange}
            />
            <div className="text-red-500">{errors.digits}</div>
          </div>
        </section>
        <section className="p-1 my-1">
          <label>Numbers</label>
          <div>
            <input
              type="text"
              name="numbers"
              value={numbers}
              placeholder="Enter Numbers"
              className="border w-full p-1 mt-1 bg-slate-50 rounded"
              onChange={handleChange}
            />
            <div className="text-red-500">{errors.numbers}</div>
          </div>
        </section>
        <section className="p-1 my-1">
          <label>AlphaNumeric</label>
          <div>
            <input
              type="text"
              name="alphanumeric"
              value={alphanumeric}
              placeholder="Enter AlphaNumeric values"
              className="border w-full p-1 mt-1 bg-slate-50 rounded"
              onChange={handleChange}
            />
            <div className="text-red-500">{errors.alphanumeric}</div>
          </div>
        </section>
        <section className="p-1 my-1">
          <label>TextArea</label>
          <div>
            <textarea
              rows={7}
              cols={30}
              name="textarea"
              value={textarea}
              className="border rounded bg-slate-50 p-1 mt-1"
              onChange={handleChange}
            ></textarea>
            <div className="text-red-500">{errors.textarea}</div>
          </div>
        </section>
        <section className="p-1 my-1">
          <button
            onClick={handleSubmit}
            className="border rounded p-1 mt-1 bg-red-800 text-white"
          >
            Submit
          </button>
          <button
            onClick={handleCancel}
            className="border rounded p-1 mt-1 bg-red-800 text-white"
          >
            Cancel
          </button>
        </section>
      </form>
    </>
  );
};

export default FormValidation;
