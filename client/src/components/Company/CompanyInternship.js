import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import API from "../../api";

function CompanyInternship() {

  const [company, setCompany] = useState(null);
  const [internships, setInternships] = useState([]);

  const navigate = useNavigate();
  const location = useLocation();


  const fetchData = async () => {
    try {

      const session = JSON.parse(sessionStorage.getItem("userSession"));

      if (!session) return;

      // Get company using email
      const companyRes = await API.get(`/companies?email=${session.email}`);

      const companyData = companyRes.data;

      setCompany(companyData);

      // Get internships of this company
      const internshipRes = await API.get(
        `/internships/company/${companyData._id}`
      );

      setInternships(internshipRes.data);

    } catch (error) {
      console.error(error);
    }
  };


  useEffect(() => {
    fetchData();
  }, [location]);


  const deleteInternship = async (id) => {

    try {

      await API.delete(`/internships/${id}`);

      setInternships(prev =>
        prev.filter(i => i._id !== id)
      );

    } catch (error) {
      console.error(error);
    }

  };
const handlePayment = async () => {
  try {
    const { data: order } = await API.post("/payment/create-order");

    const options = {
      key: "rzp_test_SW9lLn27Vd1yga",
      amount: order.amount,
      currency: order.currency,
      order_id: order.id,

      name: "InternSpark",
      description: "Unlock Unlimited Internship Posts",

      handler: async function (response) {
        try {
          await API.post("/payment/verify", {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            companyId: company._id
          });

          alert("Payment Successful 🎉");
          fetchData();

        } catch (err) {
          console.error(err);
          alert("Verification failed ❌");
        }
      }
    };

    // ✅ THIS MUST BE OUTSIDE handler
    const rzp = new window.Razorpay(options);

    rzp.on("payment.failed", function (response) {
      console.error(response.error);
      alert("Payment Failed ❌");
    });

    rzp.open();

  } catch (error) {
    console.error(error);
    alert("Payment failed");
  }
};
  if (!company)
    return <div className="text-center mt-5">Loading...</div>;


  return (
    <div className="my-5" style={{
    marginLeft: "20%",
    marginRight: "10%"
  }}>

      <h2 className="text-center fw-bold mb-4 text-primary">
        Internship Management
      </h2>


      <div className="card shadow-sm border-0 mb-4 rounded-4 ">
        <div className="card-body d-flex justify-content-between align-items-center px-4 py-3">

          <h5 className="m-0 fw-semibold">Post Internship</h5>

        {company.postCount >= 1 && !company.hasPaid ? (

  <button
    className="btn btn-warning px-4 fw-semibold"
    onClick={handlePayment}
  >
    Pay ₹99
  </button>

) : (

  <button
    className="btn btn-success px-4 fw-semibold"
    onClick={() => navigate("/add-internship")}
  >
    Add Internship
  </button>
  

)}
        </div>
      </div>


      <div className="card shadow border-0 rounded-4">

        <div className="card-header bg-light fw-bold fs-5 border-0">
          Internship List
        </div>


        <div className="card-body p-0">

          <div className="table-responsive">

            <table className="table table-striped align-middle text-center mb-0">

              <thead className="table-dark">

                <tr>
                  <th>Title</th>
                  <th>Description</th>
                  <th>Stipend</th>
                  <th>Duration</th>
                  <th>Eligibility</th>
                  <th colSpan={2}>Action</th>
                </tr>

              </thead>


              <tbody>

                {internships.length > 0 ? (

                  internships.map((i) => (

                    <tr key={i._id}>

                      <td>{i.title}</td>

                      <td>{i.description}</td>

                      <td>{i.stipend}</td>

                      <td>{i.duration}</td>

                      <td>{i.elegibility}</td>

                      <td>

                        <button
                          className="btn btn-success btn-sm px-3"
                          onClick={() =>
                            navigate(`/edit-internship/${i._id}`)
                          }
                        >
                          Edit
                        </button>

                      </td>

                      <td>

                        <button
                          className="btn btn-danger btn-sm px-3"
                          onClick={() =>
                            deleteInternship(i._id)
                          }
                        >
                          Delete
                        </button>

                      </td>

                    </tr>

                  ))

                ) : (

                  <tr>
                    <td colSpan="7">No internships available</td>
                  </tr>

                )}

              </tbody>

            </table>

          </div>

        </div>

      </div>

    </div>
  );

}

export default CompanyInternship;