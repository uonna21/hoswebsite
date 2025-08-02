// script.js

function login() {
    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    if (email === "reception@hospital.com") {
        window.location.href = "reception.html";
    } else if (email === "doctor@hospital.com") {
        window.location.href = "doctor.html";
    } else {
        alert("الإيميل غير معروف!");
    }
}

// استقبال المرضى وتسجيلهم
function assignPatient() {
    const name = document.getElementById("patientName").value;
    const doctor = document.getElementById("doctorSelect").value;

    if (name === "") {
        alert("أدخل اسم المريض");
        return;
    }

    const list = document.getElementById("patientList");
    const li = document.createElement("li");
    li.textContent = ` المريض: ${name} → ${doctor}`;
    list.appendChild(li);

    // حفظ محلي (لو تبغين في Firebase لاحقاً نضيفه)
    localStorage.setItem(name, doctor);
}

// في صفحة الدكتور – عرض المرضى
window.onload = function () {
    const list = document.getElementById("doctorPatientsList");
    if (list) {
        for (let i = 0; i < localStorage.length; i++) {
            const name = localStorage.key(i);
            const doctor = localStorage.getItem(name);
            if (window.location.pathname.includes("doctor.html") && doctor === "د. أحمد") {
                const li = document.createElement("li");
                li.textContent = ` المريض: ${name};`
                list.appendChild(li);
            }
        }
    }
};