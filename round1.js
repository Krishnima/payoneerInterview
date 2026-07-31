/*
ques1
const input= [
    {
        
   id: 1, name: 'Profile Setup', tasks: [
    { id: 104, name: 'Upload Verification Documents', order: 4, completed: true },
    { id: 102, name: 'Add Address Details', order: 2, completed: true },
    { id: 101, name: 'Add Personal Details', order: 1, completed: true },
    { id: 103, name: 'Add Bank Account Details', order: 3, completed: true }
  ]},
  { id: 2, name: 'Contract Signing', tasks: [
    { id: 202, name: 'Contract Signing by Client', order: 2, completed: false },
    { id: 201, name: 'Contract Signing by Employee', order: 1, completed: false }
  ]},
  { id: 3, name: 'Account Activation', tasks: [
    { id: 302, name: 'Account Activation', order: 2, completed: false },
    { id: 301, name: 'Background / Document Verification', order: 1, completed: false }
    ]
        
    }
];

function 
getCurrStagewithtasks(stages){
    for(const stage of stages ){
      const sortedTasks=stage.tasks.sort((a,b) => a.order- b.order);
    
      if(sortedTasks.every(task => task.completed)){
          continue;}
         
      let readyAssigned=false;
      const res=[];
      for(const task of sortedTasks){
        if(task.completed){
          res.push({
            id: task.id,
            name: task.name,
            status: "completed"
        } );
     } else if(!readyAssigned ){
         res.push({
    id: task.id,
    name: task.name,
    status: "ready"
});
readyAssigned=true;
     }else{
        res.push({
             id: task.id,
             name: task.name,
             status: "locked"
        });
     }
}
        return {
            stageId: stage.id, 
        stageName: stage.name, 
        tasks:res  
        };
    }
      return {
        stageId: null,
        stageName: null,
        tasks: [],
        message: "Onboarding complete"
      };

}
console.log(JSON.stringify(getCurrStagewithtasks(input), null, 2));
*/


/*
ques 2
app.get("/onboarding/stages", 
(req, res)=>{
    res.json(stages);
});


// get/onboarding curr
app.get("/onboarding/current",
    (req, res) =>{
        res.json(getCurrentStageWithTasks(stages));
    
});

// post/ task id completed

 app.post("/onboarding/tasks/:taskId/complete", (req, res)=>{
    const taskId=Number(req.params.taskId);
    const currentStage=getCurrentStageWithTasks(stages);
    const readyTask=currentStage.tasks.find(task => task.status==="ready");
    if(!readyTask){
        return res.status(400).json({message: "No task available to complete"});
    }
    if(readyTask.id !== taskId){
        return res.status(400).json({message: "Task is locked"});
            
    }
    const task=stage.tasks.find(t => t.id === taskId);
    if(task.completed){
       if(task.completed){
        return res.status(400).json({message: "Task is already completed"});
       }
    
        if(task){
            task.completed=true;
           break;
        }
    }
    res.json(getCurrentStageWithTasks(stages));
 });

 */
ques3
 import {useEffect, useState} from "react";
 function App(){
    const [stages, setStages]=useState([]);
    const [current , setCurrent]=useState(null);
    useEffect(() => {
        fetchData();
    }, []);
    async function fetchData(){
        const s=await fetch("/onboarding/stages").then(r => r.json());
        const c=await fetch("/onboarding/current").then(r => r.json());
    }
 }
  