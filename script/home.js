const loadissue=()=>{
    const url="https://phi-lab-server.vercel.app/api/v1/lab/issues"
    fetch(url)
    .then((res)=>res.json())
    .then(issuData=>{
        displayissue(issuData)
    })
};

//{
// "status": "success",
// "message": "Issues fetched successfully",
// "data": [
// {
// "id": 1,
// "title": "Fix navigation menu on mobile devices",
// "description": "The navigation menu doesn't collapse properly on mobile devices. Need to fix the responsive behavior.",
// "status": "open",
// "labels": [
// "bug",
// "help wanted"
// ],
// "priority": "high",
// "author": "john_doe",
// "assignee": "jane_smith",
// "createdAt": "2024-01-15T10:30:00Z",
// "updatedAt": "2024-01-15T10:30:00Z"
// },

const displayissue =(issues50)=>{
    //console.log(issues50)
    //get the html issue container and empty the container
    const  issueContainer=document.getElementById("issue-container");
    issueContainer.innerHTML="";
    for(let issue50 of issues50){
        //console.log(issue50)
        // create element
     const issueCardDiv=document.createElement('div');
     issueCardDiv.innerHTML=` <div class="issue-card">
                <p>${issue50.id}</p>
                <h2>${issue50.data.title}</h2>
                <p>${issue50.data.description}</p>
                <p>${issue50.priority}</p>
                <p>${issue50.assignee}</p>
                <p>${issue50.createdAt}</p>
                <p>${issue50.updatedAt}</p>

            </div>`
    issueContainer.append(issueCardDiv)
  
    }
    
}


 loadissue();