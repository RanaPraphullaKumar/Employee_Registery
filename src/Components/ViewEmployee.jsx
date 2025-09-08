import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const ViewEmployee = () => {
  let navigate = useNavigate();
  let { id } = useParams();
  let [employee, setEmployee] = useState(null);
  let fetchData = async () => {
    let { data } = await axios.get(`http://localhost:3000/employee/${id}`);
    setEmployee(data);
  };
  useEffect(() => {
    fetchData();
  }, []);
  return (
    <div className="view-individual-cart">
      {employee == null ? (
        "Loading...."
      ) : (
        <article>
          <div id="view-user-container">
            <div id="view-user-photo-container">
              <img src={employee.photo} alt={employee.name} />
            </div>
            <div id="view-user-details-container">
              <h1>{employee.name}</h1>
              <p>📞{employee.phone}</p>
              <p>📩{employee.email}</p>
              <p>🗓{employee.dob}</p>
              <p>🏢{employee.designation}</p>
            </div>
          </div>

          <div id="view-Employee-bio">
            <h3>Employee Bio</h3>
            <p>
              Lorem ipsum dolor sit amet consectetur, adipisicing elit. Dolorem,
              reprehenderit nam veritatis voluptatem dolorum eaque. Nemo illo
              laboriosam, adipisci delectus quasi expedita consequuntur numquam
              vitae! Debitis vel optio voluptate velit voluptatibus excepturi
              fugiat mollitia obcaecati nemo exercitationem iste non in
              pariatur, maxime laborum adipisci temporibus. Laudantium cumque
              nihil fugiat mollitia sequi corrupti! Quasi, accusamus ratione
              esse in officia harum laborum molestiae itaque neque laudantium
              animi eaque aliquam nemo adipisci facere, possimus quo dolorum
              fuga id hic. Maiores sit sapiente temporibus placeat magnam harum
              reprehenderit labore illum, provident perspiciatis deleniti rerum
              earum distinctio, consequuntur nobis beatae est iusto a recusandae
              sint omnis enim? Dolorum voluptatum quas blanditiis maiores harum!
              Cumque amet, laboriosam labore quod totam, dolores magni ex,
              architecto ducimus dignissimos laborum vitae cupiditate nobis
              aliquid molestiae voluptatum? Laborum accusamus in ex eius animi
              debitis repellendus cumque quam atque nemo praesentium dolorem
              incidunt sit nihil, exercitationem consectetur voluptates
              perferendis rerum ipsum!
            </p>
          </div>
          <button
            className="view-Employee-bio-button"
            onClick={() => navigate("/")}
          >
            go to home
          </button>
        </article>
      )}
    </div>
  );
};

export default ViewEmployee;
