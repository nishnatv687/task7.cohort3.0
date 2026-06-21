const addTask=document.querySelector(".addtask");
const formContainer=document.querySelector(".forms");
const main =document.querySelector("main");
const Close=document.querySelector(".close");
const taskContainer=document.querySelector(".task-container");
const create =document.querySelector(".create");
const taskcard=document.createElement("div");
const inp1 =document.querySelector(".task");
const inp2=document.querySelector(".Task-info");
const form=document.querySelector("form");
const inp3 = document.querySelector("#category");
const btns=document.querySelector(".btns");
const themeBtn = document.querySelector(".themebtn");
const domSection=document.querySelector(".dom-section");
const domBtn=document.querySelector(".dom-btn");
const back=document.querySelector(".back");
const bubblingBtn=document.querySelector(".bubble-btn");
const bubblingPage=document.querySelector(".bubbling-page");
const bubbleBack=document.querySelector(".bubble-back");
const outer = document.querySelector(".outer");
const middle = document.querySelector(".middle");
const inner = document.querySelector(".inner");
const capturingBtn =document.querySelector(".capture-btn");
const capturingPage=document.querySelector(".capturing-page");
const captureBack =document.querySelector(".capture-back");
const outer2 = document.querySelector(".outer2");
const middle2 = document.querySelector(".middle2");
const inner2 = document.querySelector(".inner2");
const renderBtn = document.querySelector(".render-btn");
const renderingPage = document.querySelector(".rendering-page");
const renderBack=document.querySelector(".render-back");
const pendingCount = document.querySelector(".pending-count");
const completedCount = document.querySelector(".completed-count");

const ui = ()=>{
    taskContainer.innerHTML="";
    taskdata.forEach((elem,index)=>{
        taskContainer.innerHTML+=` <div class="task-card"
                data-id="${index}"
                data-status="${elem.status}"
                data-category="${elem.category}">
                <div class="card-content">
                <h3>Tittle - ${elem.task}</h3>
                <h4>Task - ${elem.taskInfo}</h4>
                <h6>Category - ${elem.category}</h6>
                <h5>Task-${elem.status}</h5>
            </div>
            <div class="card-btns">
                <button onclick="updateProduct('${elem.task}')" class="edit">UPDATE</button>
               <button type="button" class="complete" data-index="${index}">COMPLETE</button>
               <button type="button" class="delete" data-index="${index}">DELETE</button>
            </div>
            </div>`

    });

    let pending = 0;
    let completed = 0;
    taskdata.forEach((elem)=>{
        if(elem.status === "Pending"){
            pending++;
        } else {
            completed++;
        }

    }); 
    pendingCount.textContent = pending;
    completedCount.textContent = completed;
};

let taskdata=[];

const savedTasks=localStorage.getItem("tasks");
if(savedTasks){
    taskdata=JSON.parse(savedTasks);
   if(taskdata.length>0){
    ui();
    taskContainer.style.display="flex";
   }else{
    taskContainer.style.display="none";
   }
};
let darkMode = false;
let updateIndex=null;

addTask.addEventListener("click",()=>{
  formContainer.style.display="flex";
  taskContainer.classList.add("blur");
  btns.style.display="none";
 
});
Close.addEventListener("click",(e)=>{
    e.preventDefault();

    formContainer.style.display = "none";
    taskContainer.classList.remove("blur");
    btns.style.display = "flex";
    if(taskdata.length > 0){
        taskContainer.style.display = "flex";
    }
});
create.addEventListener("click",(event)=>{
   event.preventDefault();
   let task=inp1.value;
   let taskInfo=inp2.value;
   let category=inp3.value; 


   if(task.trim()==="" || taskInfo.trim()==="" || !category){
    alert("Please fill it Properly or Check the category section");
    return;
   }

   let obj={
    task,
    taskInfo,
    category,
    status:"Pending",
   };

   if(updateIndex!==null){
    taskdata[updateIndex]=obj;
    updateIndex=null;
   }else{
      taskdata.push(obj);
      localStorage.setItem("tasks",JSON.stringify(taskdata));
   }
   ui();
   localStorage.setItem("tasks",JSON.stringify(taskdata));

   formContainer.style.display="none";
   taskContainer.style.display="flex";
   taskContainer.classList.remove("blur");
   btns.style.display="flex"
   form.reset();
});

taskContainer.addEventListener("click",(e)=>{

    const index = e.target.dataset.index;

    if(e.target.classList.contains("complete")){

        const card=e.target.closest(".task-card");

        console.log(card.dataset.id);
        console.log(card.dataset.status);
        console.log(card.dataset.category);


        if(taskdata[index].status === "Pending"){
            taskdata[index].status="Completed";
           card.setAttribute("data-status","Completed");
        }else{
            taskdata[index].status="Pending";
           card.setAttribute("data-status","Pending");
        }

        localStorage.setItem("tasks",JSON.stringify(taskdata));

        ui();
    }

    if(e.target.classList.contains("delete")){

        taskdata.splice(index,1);
        localStorage.setItem("tasks",JSON.stringify(taskdata));
        ui();

        if(taskdata.length === 0){
            taskContainer.style.display = "none";
        }
    }

});

const updateProduct=(name)=>{
  formContainer.style.display="flex";
  let Task =taskdata.find((elem)=>elem.task===name);
  updateIndex=taskdata.findIndex((elem)=>elem.task===name);
  form[0].value=Task.task;
  form[1].value=Task.taskInfo;
};

themeBtn.addEventListener("click",()=>{

    if(!darkMode){

        document.body.classList.add("dark");

        themeBtn.textContent = "☀️ Light Mode";

        darkMode = true;

    }else{

        document.body.classList.remove("dark");

        themeBtn.textContent = "🌙 Dark Mode";

        darkMode = false;
    }

});

domBtn.addEventListener("click",()=>{
  main.style.display="none";
  domSection.style.display="flex";
});

back.addEventListener("click",()=>{
  main.style.display="flex";
  domSection.style.display="none";
});

bubblingBtn.addEventListener("click",()=>{
 domSection.style.display="none";
  bubblingPage.style.display="flex";
});

bubbleBack.addEventListener("click",()=>{
    bubblingPage.style.display="none";
    domSection.style.display="flex";
});

outer.addEventListener("click",()=>{

    console.log("Outer");

});

middle.addEventListener("click",()=>{

    console.log("Middle");

});

inner.addEventListener("click",()=>{

    console.log("Inner");

});

outer2.addEventListener("click",()=>{
    console.log("Outer");
},true);

middle2.addEventListener("click",()=>{
    console.log("Middle");
},true);

inner2.addEventListener("click",()=>{
    console.log("Inner");
},true);

capturingBtn.addEventListener("click",()=>{
 domSection.style.display="none";
  capturingPage.style.display="flex";
});

captureBack.addEventListener("click",()=>{
    capturingPage.style.display="none";
    domSection.style.display="flex";
});

renderBtn.addEventListener("click", () => {
    domSection.style.display = "none";
    main.style.display="none";
    renderingPage.style.display = "flex";
});
renderBack.addEventListener("click",()=>{
    domSection.style.display = "none";
    main.style.display="flex";
    renderingPage.style.display = "none";
});