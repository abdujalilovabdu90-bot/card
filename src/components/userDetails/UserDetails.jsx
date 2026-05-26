import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

const UserDetails = () => {
  const [users, setUsers] = useState(null);
  const { id } = useParams();

  useEffect(() => {
    fetch(`http://localhost:4000/users/${id}`)
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, [id]);

  return (
    <div>
      <h1 className="w">
        <strong>User details</strong>
      </h1>

      {!users && <h1>Loading...</h1>}
      {users && (
        <>
          <div className="card_clas">
            <h2>inch:{users.inch}</h2>
            <h2>memory:{users.memory}</h2>
            <h2>ssd:{users.ssd}</h2>
            <h2>gpu:{users.gpu}</h2>
            <h2>cycle:{users.cycle}</h2>
            <h2>price:{users.price}</h2>
            <button className="bb">Send</button>
          </div>
        </>
      )}
    </div>
  );
};

export default UserDetails;
