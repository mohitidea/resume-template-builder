import '../../App.css';
function MySkills() {
  return (
    <div className="mt-3 text-11">
      <h5 className="border-bottom border-2 border-dark">Skills</h5>

      <div className="row gx-1">
        <div className="col-auto fw-bold">Web Technologies:</div>
        <div className="col-auto">
          HTML, CSS, Bootstrap, Angular Material, JavaScript, Node.js &amp; Express, Java,
          Spring Basics, TypeScript, React, Angular, MEAN-MERN stack DevOps basics
        </div>
      </div>

      <div className="row gx-1">
        <div className="col-auto fw-bold">Programming Tools:</div>
        <div className="col-auto">
          Basics of C, C++, Java, Python, Data Structures and Algorithms, Object-Oriented Programming
        </div>
      </div>

      <div className="row gx-1">
        <div className="col-auto fw-bold">Cloud:</div>
        <div className="col-auto">Cloud Computing (AWS), AWS Services</div>
      </div>

      <div className="row gx-1">
        <div className="col-auto fw-bold">Cloud:</div>
        <div className="col-auto">Cloud Computing (AWS), AWS Services</div>
      </div>

      <div className="row gx-1">
        <div className="col-auto fw-bold">Databases:</div>
        <div className="col-auto">MySQL, MongoDB</div>
      </div>

      <div className="row gx-1">
        <div className="col-auto fw-bold">Technologies / Tools / Others:</div>
        <div className="col-auto">
          MS Visual Studio Code, Git, JIRA, Bitbucket, Agile Development, Gen AI tools
          <span className="fw-semibold ms-2">Notable Libraries:</span> Highcharts, NGX Charts, DevXtreme
        </div>
      </div>

    </div>
  );
}

export default MySkills;