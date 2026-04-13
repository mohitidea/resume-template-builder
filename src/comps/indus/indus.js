import '../../App.css';
function MyIndExp() {
  return (
    <div className="mt-3 text-12">
      <h5 className="border-bottom border-2 border-dark">Work Experience</h5>

      <div className="mb-3">
        <div className="d-flex justify-content-between align-items-center small">
          <div className="d-flex flex-wrap align-items-center">
            <strong>Digital Specialist Engineer- L1</strong>
            <span className="mx-2">|</span>
            <span className="text-muted fw-bold">Infosys Ltd.</span>
            <span className="mx-2">|</span>
            <span className="text-muted fw-bold">Noida, India</span>
          </div>
          <span className="text-muted fw-bold ms-3">
            Oct 2023 - Present
          </span>
        </div>
        <ul className="small mb-1">
          <li>
            Full-stack developer involved in building and enhancing enterprise
            applications using modern JavaScript, Java frameworks, AWS-Cloud and backend technologies.
          </li>
        </ul>
      </div>

      <div className="mb-3">
        <div className="d-flex justify-content-between align-items-center small">
          <div className="d-flex flex-wrap align-items-center">
            <strong>Digital Specialist Engineer- L0</strong>
            <span className="mx-2">|</span>
            <span className="text-muted fw-bold">Infosys Ltd.</span>
            <span className="mx-2">|</span>
            <span className="text-muted fw-bold">Noida, India</span>
          </div>
          <span className="text-muted fw-bold ms-3">
            Mar 2021 - Sept 2023
          </span>
        </div>
        <ul className="small mb-1">
          <li>
            MEAN stack developer contributing to scalable, enterprise-level
            applications.
          </li>
        </ul>
      </div>

      <div className="mb-3">
        <div className="d-flex justify-content-between align-items-center small">
          <div className="d-flex flex-wrap align-items-center">
            <strong>System Engineer Specialist Trainee</strong>
            <span className="mx-2">|</span>
            <span className="text-muted fw-bold">Infosys Ltd.</span>
            <span className="mx-2">|</span>
            <span className="text-muted fw-bold">Mysore, India</span>
          </div>
          <span className="text-muted fw-bold ms-3">
            Nov 2020 - Feb 2021
          </span>
        </div>
        <ul className="small mb-1">
          <li>
            Completed Infosys MEAN stack training and technical assessments, soft skills
            and business communication training, developed a demo e-commerce shopping
            web application using MEAN stack.
          </li>
        </ul>
      </div>

    </div>
  );
}

export default MyIndExp;