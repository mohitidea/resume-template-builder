import '../../App.css';

function MyEdu() {
  return (
    <div className="mt-3">
      <h5 className="border-bottom border-2 border-dark">Education</h5>
      <div className="text-12">
        <div className="row align-items-center">
          <div className="col">
            <h6 className="mb-1">
              Bachelor of Engineering, Computer Science
              <span className="text-muted fw-bold"> | CGPA: 82.6</span>
            </h6>
          </div>

          <div className="col-auto">
            <p className="mb-1 small text-muted fw-bold">
              2016-2020
            </p>
          </div>
        </div>
        <div className="mb-0">
          University Institute of Technology, The University of Burdwan
        </div>
      </div>
    </div>
  );
}

export default MyEdu;