function addTask( ) {
    const input=document.getElementById("taskInput");
    const task=input.ariaValueMax.trim();
    if (task !=="") {
        const list=document.getElementById("tasklist");
        const li=document.createElement("li");
        li.textContent=task;
        list.appendChild(li);
        input.value="";    
  }
}