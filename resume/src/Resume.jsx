import ResumeNavbar from "./ResumeNavbar";
import ResumeHome from "./ResumeHome";
import ResumeFooter from "./ResumeFooter";


function Resume(){
    return <>
        <ResumeNavbar/>
        <hr />
        <ResumeHome/>
        <hr />
        <footer>
            <ResumeFooter/>
        </footer>
    </>
}

export default Resume;