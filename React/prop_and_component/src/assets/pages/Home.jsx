import StudentDetails from "../component/StudentDetails";

const Home =() =>{

    const RSTCourse = {
        CName:"Java Full stack development",
        Cduration : "200 hrs"
    };
    return(

        <>
        <div>
            This is home page
        </div>
        <StudentDetails Name="Rohit" Age="23" Roll No = "0133CI241204" />
         <StudentDetails Name="sujal" Age="18"/>
          <StudentDetails Name="raja" Age="22"/>


          <CourseCard Course={RSTCourse } />


        </>
    );
};
export default Home;