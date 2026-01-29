let selectedCourse = "", progress = 20, completedModules = 0;

const courses = {
    "Web Development": {
        img: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97",
        desc: "Build modern websites using HTML, CSS and JavaScript.",
        teacher: "John Smith",
        list: ["HTML","CSS","JavaScript","Projects"],
        notes: ["HTML Basics","CSS Layouts","JavaScript DOM","Final Project"]
    },
    "Python Programming": {
        img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5",
        desc: "Learn Python for logic building and automation.",
        teacher: "Sarah Khan",
        list: ["Syntax","Loops","Functions","OOP"],
        notes: ["Variables","Loops","Functions","OOP"]
    },
    "UI UX Design": {
        img: "https://images.unsplash.com/photo-1507209696998-3c532be9b2b5",
        desc: "Design user-friendly mobile and web interfaces.",
        teacher: "Emily Rose",
        list: ["UX Research","UI Design","Figma"],
        notes: ["UX Basics","UI Principles","Design Tools"]
    },
    "Data Science": {
        img: "https://images.unsplash.com/photo-1555949963-aa79dcee981c",
        desc: "Analyze data and gain insights using tools.",
        teacher: "David Brown",
        list: ["Data Analysis","Visualization"],
        notes: ["Data Cleaning","Charts"]
    },
    "Digital Marketing": {
        img: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",
        desc: "Master marketing strategies for online growth.",
        teacher: "Michael Lee",
        list: ["SEO","Social Media","Email Marketing"],
        notes: ["SEO Basics","Facebook Ads","Email Campaigns"]
    },
    "Mobile App Development": {
        img: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9",
        desc: "Create apps for Android and iOS devices.",
        teacher: "Daniel White",
        list: ["Flutter","React Native","App Deployment"],
        notes: ["Flutter Basics","UI Design","App Launch"]
    },
    "Graphic Design": {
        img: "https://images.unsplash.com/photo-1503602642458-232111445657",
        desc: "Design creative visuals for digital and print media.",
        teacher: "Olivia Martin",
        list: ["Photoshop","Illustrator","Branding"],
        notes: ["Logo Design","Color Theory","Print Design"]
    }
};

function go(id){
    document.querySelectorAll("section").forEach(s => s.classList.remove("active"));
    document.getElementById(id).classList.add("active");
    updateDashboard();
}

function loadCourses(){
    const courseGrid = document.getElementById("courseGrid");
    courseGrid.innerHTML = "";
    for(let c in courses){
        courseGrid.innerHTML += `
            <div class="card" onclick="openDetails('${c}')">
                <img src="${courses[c].img}">
                <div>
                    <h3>${c}</h3>
                    <p>${courses[c].desc}</p>
                </div>
            </div>
        `;
    }
}
loadCourses();

function filterCourses(){
    let val = document.getElementById("search").value.toLowerCase();
    document.querySelectorAll(".card").forEach(card => {
        card.style.display = card.innerText.toLowerCase().includes(val) ? "block" : "none";
    });
}

function openDetails(c){
    selectedCourse = c;
    go("details");
    document.getElementById("cTitle").innerText = c;
    document.getElementById("cDesc").innerText = courses[c].desc;
    document.getElementById("cTeacher").innerText = courses[c].teacher;
    document.getElementById("cList").innerHTML = courses[c].list.map(i=>`<li>${i}</li>`).join("");
}

function enroll(){
    completedModules = 0;
    progress = 20;

    document.getElementById("prog").style.width = progress+"%";
    document.getElementById("dCourse").innerText = selectedCourse;

    go("notes");
    document.getElementById("nTitle").innerText = selectedCourse + " – Course Modules";
    document.getElementById("modules").innerHTML = courses[selectedCourse].notes.map((n,i)=>`
        <div class="module">
            <h4>Module ${i+1}</h4>
            <p>${n}</p>
            <button class="btn" onclick="complete(${i})">Mark Complete</button>
        </div>
    `).join("");
    updateDashboard();
}

function complete(i){
    completedModules++;
    progress = Math.round((completedModules / courses[selectedCourse].notes.length) * 100);
    document.getElementById("prog").style.width = progress+"%";
    updateDashboard();
}

function updateDashboard(){
    document.getElementById("totalModules").innerText = selectedCourse ? courses[selectedCourse].notes.length : 0;
    document.getElementById("completedModules").innerText = completedModules;
    let next = courses[selectedCourse]?.notes[completedModules] || "-";
    document.getElementById("nextModule").innerText = next;
}