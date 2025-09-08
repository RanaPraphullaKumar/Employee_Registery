import { useFormik } from "formik";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import { useEffect } from "react";

const UpdateEmployee = () => {
  let { id } = useParams();
  let navigate = useNavigate()
  let formik = useFormik({
    initialValues: {
      name: "",
      designation: "",
      phone: "",
      email: "",
      dob: "",
      photo: "",
    },
    onSubmit: (details, { resetForm }) => {
      axios.put(`http://localhost:3000/employee1`,details)
      resetForm()
      toast.success("Employee Updated Successfully")
      setTimeout(()=>{
        navigate("/")
      },4000)
    },
  });

  let handleImageChange = (e) => {
    let file = e.target.files[0];
    if (file) {
      let reader = new FileReader();
      reader.onload = () => {
        formik.setFieldValue("photo", reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  let fetchData = async () => {
    let { data } = await axios.get(`http://localhost:3000/employee/${id}`);
    formik.setValues(data);
  };

  useEffect(() => {
    fetchData();
  }, []);

  let { name, designation, phone, email, dob, photo } = formik.values;
  let { handleChange, handleSubmit } = formik;
  return (
    <>
      <div className="form">
        <form onSubmit={handleSubmit}>
          <label htmlFor="name">Name: </label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter Your Name"
            value={name}
            onChange={handleChange}
          />
          <br />
          <br />
          <label htmlFor="email">Email: </label>
          <input
            type="email"
            id="email"
            name="email"
            placeholder="Enter Your Email"
            value={email}
            onChange={handleChange}
          />
          <br />
          <br />
          <label htmlFor="phone">Phone: </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            placeholder="Enter Your mobile no."
            value={phone}
            onChange={handleChange}
          />
          <br />
          <br />
          <label htmlFor="designation">Designation: </label>
          <input
            type="text"
            id="designation"
            name="designation"
            placeholder="Enter Your designation"
            value={designation}
            onChange={handleChange}
          />
          <br />
          <br />
          <label htmlFor="dob">DOB: </label>
          <input
            type="date"
            id="dob"
            name="dob"
            placeholder="Enter Your dob"
            value={dob}
            onChange={handleChange}
          />
          <br />
          <br />
          <label htmlFor="photo">Photo: </label>
          <input
            type="file"
            id="photo"
            name="photo"
            placeholder="Enter Your photo"
            onChange={handleImageChange}
          />
          <br />
          <br />
          <input id="submit" type="submit" />
        </form>
        <ToastContainer />
        <button onClick={() => navigate("/")}>go to home</button>
      </div>
    </>
  );
};

export default UpdateEmployee;
