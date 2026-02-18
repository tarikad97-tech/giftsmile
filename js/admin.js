// حماية الدخول
if(localStorage.getItem("isLoggedIn") !== "true"){
    window.location.href = "login.html";
}

// زر تسجيل الخروج
const logoutBtn = document.getElementById("logoutBtn");
logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "login.html";
});

// ================================
// البيانات
// ================================
let defaultData = { clothes: [], shoes: [], accessories: [], party: [] };
let shares = JSON.parse(localStorage.getItem("shares")) || defaultData;
let pending = JSON.parse(localStorage.getItem("pending")) || defaultData;

// ================================
// عرض الجدول
// ================================
function renderTables(){
    const pendingTbody = document.querySelector("#pendingTable tbody");
    const approvedTbody = document.querySelector("#approvedTable tbody");

    pendingTbody.innerHTML = "";
    approvedTbody.innerHTML = "";

    // المعلقة
    Object.keys(pending).forEach(type => {
        pending[type].forEach((donation, index) => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${type}</td>
                <td>${donation.name}</td>
                <td>${donation.phone}</td>
                <td>
                    <button class="action-btn approve" data-type="${type}" data-index="${index}">اعتماد</button>
                    <button class="action-btn delete" data-type="${type}" data-index="${index}">حذف</button>
                </td>
            `;
            pendingTbody.appendChild(tr);
        });
    });

    // المعتمدة
    Object.keys(shares).forEach(type => {
        shares[type].forEach((donation, index) => {
            const tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${type}</td>
                <td>${donation.name}</td>
                <td>${donation.phone}</td>
                <td>
                    <button class="action-btn delete" data-approved="true" data-type="${type}" data-index="${index}">حذف</button>
                </td>
            `;
            approvedTbody.appendChild(tr);
        });
    });
}

// ================================
// الأحداث
// ================================
document.addEventListener("click", e => {
    // اعتماد تبرع
    if(e.target.classList.contains("approve")){
        const type = e.target.dataset.type;
        const index = e.target.dataset.index;

        // نقل من المعلقين للمعتمدين
        shares[type].push(pending[type][index]);
        pending[type].splice(index,1);

        localStorage.setItem("shares", JSON.stringify(shares));
        localStorage.setItem("pending", JSON.stringify(pending));

        renderTables();
    }

    // حذف تبرع
    if(e.target.classList.contains("delete")){
        const type = e.target.dataset.type;
        const index = e.target.dataset.index;
        const isApproved = e.target.dataset.approved === "true";

        if(isApproved){
            shares[type].splice(index,1);
            localStorage.setItem("shares", JSON.stringify(shares));
        } else {
            pending[type].splice(index,1);
            localStorage.setItem("pending", JSON.stringify(pending));
        }

        renderTables();
    }
});

// العرض عند التحميل
renderTables();