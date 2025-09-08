import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
const Home = () => {
  let [details, setDetails] = useState(null);
  let navigate = useNavigate();
  let fetchData = async () => {
    let { data } = await axios.get("http://localhost:3000/employee");
    setDetails(data);
  };
  useEffect(() => {
    fetchData();
  }, []);

  let handleDelete = async (id) => {
    await axios.delete(`http://localhost:3000/employee/${id}`);
    toast.success("Employee Deleted Successfully");

    setTimeout(() => {
      location.reload();
    }, 1000);
  };

  return (
    <section id="home-page">
      <nav>
        <h1>Employee Registry</h1>
        <button onClick={() => navigate("/create-employee")}>
          Create Employee
        </button>
      </nav>
      <h1 id="heading">Registered Employees</h1>
      <main>
        {details == null
          ? "loading......"
          : details.map((employee) => {
              return (
                <article key={employee.id}>
                  <div id="user-container">
                    <div id="user-photo-container">
                      <img src={employee.photo} alt={employee.name} />
                    </div>
                    <div id="user-details-container">
                      <h1>{employee.name}</h1>
                      <p>📞{employee.phone}</p>
                      <p>📩{employee.email}</p>
                      <p>🗓{employee.dob}</p>
                      <p>🏢{employee.designation}</p>
                    </div>
                  </div>
                  <div id="user-container-buttons">
                    <button
                      onClick={() => navigate(`/view-employee/${employee.id}`)}
                    >
                      View
                    </button>
                    <button
                      onClick={() =>
                        navigate(`/update-employee/${employee.id}`)
                      }
                    >
                      Update
                    </button>
                    <button onClick={() => handleDelete(employee.id)}>
                      Delete
                    </button>
                  </div>
                </article>
              );
            })}
        <ToastContainer />
      </main>
    </section>
  );
};

export default Home;
