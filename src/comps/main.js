import MyCourses from "./courses/courses";
import MyEdu from "./education/education";
import MyIntro from "./intro/intro";
import MyWorkExp from "./projects/projects";
import MySkills from "./skills/skills";
import MyIndExp from "./indus/indus";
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
                    <MyIntro></MyIntro>
                    <MySkills></MySkills>
                    <MyIndExp></MyIndExp>
                    <MyWorkExp></MyWorkExp>
                    <MyCourses></MyCourses>
                    <MyEdu></MyEdu>
                </div>
            </div>
        </div>
    )
}

export default MainComp;