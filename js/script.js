document.addEventListener("DOMContentLoaded", function () {

    const taskList = document.getElementById("taskList");
    const form = document.getElementById("taskForm");

    // Create Task Card
    function createTaskCard(name, description, assignedTo, dueDate, status) {

        let badgeColor = "bg-secondary";

        if (status === "TODO") badgeColor = "bg-primary";
        if (status === "IN PROGRESS") badgeColor = "bg-warning";
        if (status === "REVIEW") badgeColor = "bg-info";
        if (status === "DONE") badgeColor = "bg-success";

        return `
            <div class="col-md-4">
                <div class="card mb-4 shadow-sm">
                    <div class="card-body">
                        <h5 class="card-title">${name}</h5>
                        <p class="card-text">${description}</p>
                        <p><strong>Assigned To:</strong> ${assignedTo}</p>
                        <p><strong>Due Date:</strong> ${dueDate}</p>
                        <span class="badge ${badgeColor}">${status}</span>
                    </div>
                </div>
            </div>
        `;
    }

    // 5 SAMPLE TASKS (Rubric Requirement)
    taskList.innerHTML += createTaskCard("Design UI", "Create homepage layout", "Harini", "2026-02-25", "TODO");
    taskList.innerHTML += createTaskCard("Build Backend", "Setup database", "Arjun", "2026-02-26", "IN PROGRESS");
    taskList.innerHTML += createTaskCard("Testing", "Unit testing modules", "Priya", "2026-02-27", "REVIEW");
    taskList.innerHTML += createTaskCard("Deployment", "Deploy to server", "Kumar", "2026-02-28", "DONE");
    taskList.innerHTML += createTaskCard("Documentation", "Write docs", "Vijay", "2026-03-01", "TODO");


    // FORM SUBMIT + VALIDATION
    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("taskName").value.trim();
        const description = document.getElementById("description").value.trim();
        const assignedTo = document.getElementById("assignedTo").value.trim();
        const dueDate = document.getElementById("dueDate").value;
        const status = document.getElementById("status").value;

        // Error elements
        const nameError = document.getElementById("nameError");
        const descriptionError = document.getElementById("descriptionError");
        const assignedError = document.getElementById("assignedError");
        const dateError = document.getElementById("dateError");
        const statusError = document.getElementById("statusError");

        // Reset errors
        nameError.textContent = "";
        descriptionError.textContent = "";
        assignedError.textContent = "";
        dateError.textContent = "";
        statusError.textContent = "";

        let isValid = true;

        if (!name) {
            nameError.textContent = "Task Name is required";
            isValid = false;
        }

        if (!description) {
            descriptionError.textContent = "Description is required";
            isValid = false;
        }

        if (!assignedTo) {
            assignedError.textContent = "Assigned To is required";
            isValid = false;
        }

        if (!dueDate) {
            dateError.textContent = "Due Date is required";
            isValid = false;
        }

        if (!status) {
            statusError.textContent = "Please select a status";
            isValid = false;
        }

        if (!isValid) return;

        // Add new task
        taskList.innerHTML += createTaskCard(name, description, assignedTo, dueDate, status);

        form.reset();
    });

});