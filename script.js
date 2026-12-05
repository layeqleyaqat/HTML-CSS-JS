function calculateGrade(){
    let english =Number(document.getElementById("english").value);
    let computer=Number(document.getElementById("computer").value);
    let math=Number(document.getElementById("math").value);
     
    if(
        document.getElementById("english").value===""||
        document.getElementById("computer").value===""||
        document.getElementById("math").value===""
    ){
        alert("Please enter all the marks");
        return;
    } 
    if(
        english<0||english>100||
        computer<0||computer>100||
        math<0||math>100
        
    )
    {
        alert("Marks must be between 0 and 100");
        return;
    }
    let total=english+computer+math;
    let average=total/3;
     
    let grade;
    if(average>=90){
        grade="A";

    }
    else if(average>=80){
        grade="B";

    }
    else if(average>=70){
        grade="C";

    }
    else if(average>=60){
        grade="D";

    }
    else{
        grade="F";
    }
    let status;
    if(english>=40 && computer>=40&& math>=40){
        status="Pass";
    }
    else{
        status="Fail";
    }
    document.getElementById("total").textContent=total;

    document.getElementById("average").textContent=average.toFixed(2);

    document.getElementById("grade").textContent=grade;

    document.getElementById("status").textContent=status;

}
