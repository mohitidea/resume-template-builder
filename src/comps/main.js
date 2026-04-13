import MyCourses from "./courses/courses";
function MainComp() {
    const handlePrint = () => {
        window.print();
    };

    return (
        <div>
            <div>
                <div className="d-flex justify-content-end mb-3 no-print">
                    <button className="btn btn-primary btn-sm" onClick={handlePrint}>
                        <i className="bi bi-download me-1"></i> Download PDF
                    </button>
                </div>
                <div>
                    <MyCourses></MyCourses>
                </div>
            </div>
        </div>
    )
}

export default MainComp;