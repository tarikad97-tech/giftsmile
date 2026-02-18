const GOAL = 50;

// ================================
// Load Data from localStorage
// ================================
let defaultData = { clothes: [], shoes: [], accessories: [], party: [] };

let shares = JSON.parse(localStorage.getItem("shares")) || {};
let pending = JSON.parse(localStorage.getItem("pending")) || {};

// دمج البيانات مع الافتراضية لتفادي undefined
shares = { ...defaultData, ...shares };
pending = { ...defaultData, ...pending };

let currentType = "";

// ================================
// DOM Ready
// ================================
document.addEventListener("DOMContentLoaded", function(){

    const modal = document.getElementById("modal");
    const closeModalBtn = document.querySelector(".close");
    const submitBtn = document.getElementById("submitBtn");

    // ================================
    // Open Modal
    // ================================
    document.querySelectorAll(".buy-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            currentType = btn.getAttribute("data-type");
            document.getElementById("clientName").value = "";
            document.getElementById("clientPhone").value = "";
            modal.classList.add("show");
        });
    });

    // ================================
    // Close Modal
    // ================================
    if(closeModalBtn){
        closeModalBtn.addEventListener("click", () => {
            modal.classList.remove("show");
        });
    }

    window.addEventListener("click", (e) => {
        if(e.target === modal){
            modal.classList.remove("show");
        }
    });

    // ================================
    // Confirm Donation (pending)
    // ================================
    if(submitBtn){
        submitBtn.addEventListener("click", () => {

            const name = document.getElementById("clientName").value.trim();
            const phone = document.getElementById("clientPhone").value.trim();

            if(name === "" || phone === ""){
                showToast("يرجى إدخال الاسم ورقم الهاتف ❌");
                return;
            }

            if(phone.length < 8){
                showToast("رقم الهاتف غير صحيح ❌");
                return;
            }

            // إضافة التبرع إلى pending فقط
            pending[currentType].push({name, phone});
            localStorage.setItem("pending", JSON.stringify(pending));

            modal.classList.remove("show");
            showToast(`شكراً ${name} على مساهمتك ❤️`);

            // تحديث البارات الفردية فقط، البار العالمي لن يتغير حتى اعتماد الادمن
            updateUI(false); 
        });
    }

    // تحديث البارات الفردية عند تحميل الصفحة
    updateUI(false);
});

// ================================
// Approve Donations (Admin)
// ================================
function approveDonations(){
    for(let type in pending){
        if(pending[type].length > 0){
            shares[type] = shares[type].concat(pending[type]);
            pending[type] = [];
        }
    }

    localStorage.setItem("shares", JSON.stringify(shares));
    localStorage.setItem("pending", JSON.stringify(pending));

    showToast("تم اعتماد جميع التبرعات ✅");
    updateUI(true); // تحديث البار العالمي أيضاً
}

// ================================
// Update Progress Bars
// ================================
function updateUI(updateGlobal = true){
    ["clothes","shoes","accessories","party"].forEach(type => {
        let bar = document.getElementById(type + "-bar");
        if(bar){
            // نعرض عدد الـ shares وليس pending
            let val = shares[type].length;
            let percent = Math.min((val / GOAL) * 100, 100);

            bar.style.width = percent + "%";
            bar.innerText = val + " / " + GOAL;
        }
    });

    if(updateGlobal){
        // البار العالمي = أقل عدد بين الملابس والأحذية والإكسسوارات
        let total = Math.min(
            shares.clothes.length,
            shares.shoes.length,
            shares.accessories.length
        );

        let globalBar = document.getElementById("global-bar");

        if(globalBar){
            let percent = Math.min((total / GOAL) * 100, 100);
            globalBar.style.width = percent + "%";
            globalBar.innerText = total + " / " + GOAL;
        }
    }
}

// ================================
// Toast Notification
// ================================
function showToast(msg){
    const toast = document.getElementById("toast");
    if(!toast) return;

    toast.innerText = msg;
    toast.classList.add("show-toast");

    setTimeout(() => {
        toast.classList.remove("show-toast");
    }, 3000);
}

// ================================
// Countdown
// ================================
let countdown = document.getElementById("countdown");

if(countdown){

    let target = new Date("March 18, 2026 18:00:00");

    let timer = setInterval(()=>{

        let now = new Date();
        let diff = target - now;

        if(diff <= 0){
            clearInterval(timer);
            countdown.innerHTML = "اليوم هو يوم الفرحة 🎉";
            return;
        }

        let days = Math.floor(diff / (1000*60*60*24));
        let hours = Math.floor((diff % (1000*60*60*24)) / (1000*60*60));
        let minutes = Math.floor((diff % (1000*60*60)) / (1000*60));
        let seconds = Math.floor((diff % (1000*60)) / 1000);

        countdown.innerHTML =
            `باقي ${days} يوم و ${hours} ساعة و ${minutes} دقيقة و ${seconds} ثانية`;
    }, 1000);
}