import React from "react";
import { useState } from "react";

const Form2 = () => {
  let [formData, setFormdata] = useState({
    minlength: "",
    maxlength: "",
    rangelength: "",
    minvalue: "",
    maxvalue: "",
    rangevalue: "",
  });

  let { minlength, maxlength, rangelength, minvalue, maxvalue, rangevalue } =
    formData;
  let [errors, setErrors] = useState({});

  let handleChange = (e) => {
    let { name, value } = e.target;
    setFormdata({ ...formData, [name]: value });
  };

  let handleSubmit = (e) => {
    e.preventDefault();
    let validationErrors = {};
    let mandatory = "*This field is mandatory";
    if (minlength === "") {
      validationErrors.minlength = mandatory;
    } else if (minlength.length < 8) {
      validationErrors.minlength = "*Minimum length should be 8";
    }
    if (maxlength === "") {
      validationErrors.maxlength = mandatory;
    } else if (maxlength.length > 10) {
      validationErrors.maxlength = "*Maximum length should be less than 10";
    }

    if (rangelength === "") {
      validationErrors.rangelength = mandatory;
    } else if (rangelength.length < 8 || rangelength.length > 17) {
      validationErrors.rangelength = "*It should range between 8 to 17";
    }

    if (minvalue === "") {
      validationErrors.minvalue = mandatory;
    } else if (minvalue < 8) {
      validationErrors.minvalue = "*It should have minimum value of 8";
    }

    if (maxvalue === "") {
      validationErrors.maxvalue = mandatory;
    } else if (maxvalue > 10) {
      validationErrors.maxvalue = "*It should not have more than 10";
    }

    if (rangevalue === "") {
      validationErrors.rangevalue = mandatory;
    } else if (rangevalue < 8 || rangevalue > 17) {
      validationErrors.rangevalue = "*It should range between 8 to 17";
    }

    setErrors(validationErrors);
  };

  let handleReset = (e) => {
    e.preventDefault();
    setFormdata({
      minlength: "",
      maxlength: "",
      rangelength: "",
      minvalue: "",
      maxvalue: "",
      rangevalue: "",
    });
  };

  return (
    <>
      <form className="w-1/4 mt-1.5 p-1.5">
        <legend className="text-red-800 text-3xl">Form validation:</legend>
        <section className="p-1 my-1">
          <label>Minlength</label>
          <div className="my-0.5 p-1">
            <input
              type="text"
              className="p-1 mt-0.5 border rounded w-full bg-slate-50"
              name="minlength"
              value={minlength}
              onChange={handleChange}
            />
            <div className="m-0.5 p-0.5 text-red-500 ">{errors.minlength}</div>
          </div>
        </section>
        <section className="my-0.5 p-1">
          <label>MaxLength</label>
          <div className="p-1 my-0.5">
            <input
              type="text"
              className="p-1 mt-0.5 border rounded w-full bg-slate-50"
              name="maxlength"
              value={maxlength}
              onChange={handleChange}
            />
            <div className="m-0.5 p-0.5 text-red-500 ">{errors.maxlength}</div>
          </div>
        </section>
        <section className="my-1 p-1">
          <label>RangeLength</label>
          <div className="p-1 my-1">
            <input
              type="text"
              className="p-1 mt-0.5 border rounded w-full bg-slate-50"
              name="rangelength"
              value={rangelength}
              onChange={handleChange}
            />
          </div>
          <div className="m-0.5 p-0.5 text-red-500 ">{errors.rangelength}</div>
        </section>
        <section className="my-0.5 p-1">
          <label>MinValue</label>
          <div className="p-1 my-1">
            <input
              type="number"
              className="p-1 mt-1 border rounded w-full bg-slate-50"
              name="minvalue"
              value={minvalue}
              onChange={handleChange}
            />
          </div>
          <div className="m-0.5 p-0.5 text-red-500 ">{errors.minvalue}</div>
        </section>
        <section className="my-1 p-1">
          <label>MaxValue</label>
          <div className="p-1 my-1">
            <input
              type="number"
              className="p-1 mt-1 border rounded w-full bg-slate-50"
              name="maxvalue"
              value={maxvalue}
              onChange={handleChange}
            />
          </div>
          <div className="m-0.5 p-0.5 text-red-500 ">{errors.maxvalue}</div>
        </section>
        <section className="my-0.5 p-1">
          <label>RangeValue</label>
          <div className="p-1 m-0.5">
            <input
              type="number"
              className="p-1 mt-1 border rounded w-full bg-slate-50"
              name="rangevalue"
              value={rangevalue}
              onChange={handleChange}
            />
          </div>
          <div className="m-0.5 p-0.5 text-red-500 ">{errors.rangevalue}</div>
        </section>
        <section className="p-1">
          <div>
            <button
              className="bg-red-800 text-white p-1 rounded mr-1"
              onClick={handleSubmit}
            >
              Submit
            </button>
            <button
              className="bg-red-800 text-white p-1 rounded ml-1"
              onClick={handleReset}
            >
              Cancel
            </button>
          </div>
        </section>
      </form>
    </>
  );
};

export default Form2;
