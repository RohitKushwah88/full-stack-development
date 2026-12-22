const StudentDetails = (StudentData) =>{
    return (
        <>
          <div className="border rounded p-5  backdrop-brightness-50">
            <div className="text-2xl"> Student Details
             <p> <span className="font-bold"> Name:</span>
             <span> {StudentData.Name} </span>
             </p>

            </div>
             
             <div className="bg-blue-800">
                <p> <span className="font-bold"> Age:</span>
             <span  className="bg-amber-400"> {StudentData.Age}</span>
             </p>
             </div>
             
             <div className="bg-blue-800">
                <p> <span className="font-bold"> Roll No:</span>
             <span  className="bg-amber-400"> {StudentData.RollNo}</span>
             </p>
             </div>

          </div>
        </>
    );
};
export default StudentDetails;