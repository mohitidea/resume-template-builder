import '../../App.css';
function MyIntro() {
    return (
        <div>
            <div>
                <h5 style={{ textAlign: "center" }}>Mohit Kumar</h5>
                <div className="d-flex flex-wrap justify-content-center text-11 text-muted">
                    <div className="d-flex align-items-center me-3">
                        <i className="bi bi-geo-alt-fill me-1"></i><span>Noida, India</span>
                    </div>
                    <div className="d-flex align-items-center me-3">
                        <i className="bi bi-envelope-fill me-1"></i><span>mohitkumaraakash@gmail.com</span>
                    </div>
                    <div className="d-flex align-items-center me-3">
                        <i className="bi bi-phone-fill me-1"></i><span>+91-9931994392</span>
                    </div>
                    <div className="d-flex align-items-center">
                        <i className="bi bi-linkedin me-1"></i>
                        <a
                            href="https://www.linkedin.com/in/mohit-kumar-b40725171/"
                            target="_blank"
                            rel="noopener noreferrer"
                        >
                            https://www.linkedin.com/in/mohit-kumar-b40725171/
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default MyIntro;