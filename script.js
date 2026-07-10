// ===== DATA =====
const coursesData = {
    courses: [
        { id: 1, name: "Aritmética", description: "Números, operaciones, fracciones, decimales y más.", icon: "fas fa-calculator", color: "#0a4d8c" },
        { id: 2, name: "Álgebra", description: "Expresiones, ecuaciones, funciones y polinomios.", icon: "fas fa-square-root-alt", color: "#e63946" },
        { id: 3, name: "Física", description: "Movimiento, fuerzas, energía, ondas y electricidad.", icon: "fas fa-atom", color: "#9d4edd" },
        { id: 4, name: "Geometría", description: "Figuras, medición, propiedades y transformaciones.", icon: "fas fa-draw-polygon", color: "#3a86ff" },
        { id: 5, name: "Química", description: "Elementos, compuestos, reacciones y tabla periódica.", icon: "fas fa-flask", color: "#fb5607" },
        { id: 6, name: "Trigonometría", description: "Triángulos, funciones, identidades y aplicaciones.", icon: "fas fa-shapes", color: "#1d3557" }
    ],
    tomos: [
        { id: "tomo-i", name: "Tomo I" },
        { id: "tomo-ii", name: "Tomo II" },
        { id: "tomo-iii", name: "Tomo III" },
        { id: "tomo-iv", name: "Tomo IV" },
        { id: "tomo-v", name: "Tomo V" },
        { id: "tomo-vi", name: "Tomo VI" },
        { id: "tomo-vii", name: "Tomo VII" },
        { id: "tomo-viii", name: "Tomo VIII" }
    ],
    driveLinks: {
        "tomo-i": {
            2026: { 1: "https://drive.google.com/drive/folders/1tCTJ_GFt-i59GcSY8yiOYaio1mIMZ3-C?usp=drive_link",//aritmetica 
                    2: "https://drive.google.com/drive/folders/1sWbIUboC1wRgsc_o4nEjmwpn3r4He_jE?usp=drive_link",//algebra 
                    3: "https://drive.google.com/drive/folders/140V0RFrIBlpAPTk_m2oeztXfzM3-t3E8?usp=drive_link",//fisica 
                    4: "https://drive.google.com/drive/folders/1nN2KYcXD117R1ncnVStzjcEXLuppOwmf?usp=drive_link",//geometria 
                    5: "https://drive.google.com/drive/folders/1Yl7HhqneCi6LBHYLlgbozMExNFyskh2e?usp=drive_link",//quimica 
                    6: "https://drive.google.com/drive/folders/1SR6ybtrPeS52VqCIXUWEX7xdADwL2J-f?usp=drive_link" //trigonometria
                    },
            2027: { 1: "https://drive.google.com/drive/folders/1ilnm5fwzY2GuqLweTX-ePS9spthen6Gq?usp=drive_link",//aritmetica 
                    2: "https://drive.google.com/drive/folders/1KUwxNuWOjH8k_3cnnvmsh7q73pxP2sgD?usp=drive_link",//algebra 
                    3: "https://drive.google.com/drive/folders/1GNV49btxhQFVnI780e_0tsLu9zxfsxJZ?usp=drive_link",//fisica 
                    4: "https://drive.google.com/drive/folders/1Fhw_cNUNo0vN--7Dd9fjDPsCyL5ENPsw?usp=drive_link",//geometria 
                    5: "https://drive.google.com/drive/folders/1POMSQUZKxKDz8c2JULjtVAHSn67mCYbK?usp=drive_link",//quimica 
                    6: "https://drive.google.com/drive/folders/13VttIZOz-eLq6nXffov7A8qfdhGEAkR-?usp=drive_link" //trigonometria
                  }
        },
        "tomo-ii": {
            2026: { 1: "https://drive.google.com/drive/folders/1347felsr87q3T-_E2QF09gDduKayn5_z?usp=drive_link",//aritmetica 
                    2: "https://drive.google.com/drive/folders/1mcrODw4qMBbq_KQG3qnPBozT0KSLp1QQ?usp=drive_link",//algebra 
                    3: "https://drive.google.com/drive/folders/1PJv-36uBNG6ub5asSC-whun55czjNmQa?usp=drive_link",//fisica 
                    4: "https://drive.google.com/drive/folders/1g2O-TmGePYRtloggsn3NsgKaJfSegOCE?usp=drive_link",//geometria 
                    5: "https://drive.google.com/drive/folders/1r0K3VoLz5TwfKNuGlUf9QE5OBOt9wo22?usp=drive_link",//quimica 
                    6: "https://drive.google.com/drive/folders/1fJDoHujJ-cIgUIRytWpQ1iO7dg8Ph4ZJ?usp=drive_link" //trigonometria
                    },
            2027: { 1: "https://drive.google.com/drive/folders/1fAlmwuLkdf4Neb6AhLy6GEM5awNQlPIU?usp=drive_link",//aritmetica 
                    2: "https://drive.google.com/drive/folders/1Zsy3kuNvqz86ctH9J2ly_HusnPszcFyT?usp=drive_link",//algebra 
                    3: "https://drive.google.com/drive/folders/1OXqBda_zTQN7U1kEHHyDLSqSN1IgQvFe?usp=drive_link",//fisica 
                    4: "https://drive.google.com/drive/folders/1yZ5HKTk18PfHwmrlEwybCS8HJFI3RNyw?usp=drive_link",//geometria 
                    5: "https://drive.google.com/drive/folders/1A99ZMriKTrBboWGj2865rh50bGOJXAC7?usp=drive_link",//quimica 
                    6: "https://drive.google.com/drive/folders/13f2H7SN3dL2sC_jUT_hYoiylcseNSmj0?usp=drive_link" //trigonometria
                }
        },
        "tomo-iii": {
            2026: { 1: "https://drive.google.com/drive/folders/1QyKrvHn4fPImZf2XzB9Z7qoPOzFbUIb_?usp=drive_link",//aritmetica 
                    2: "https://drive.google.com/drive/folders/14EhJvdGnw0QZmfVkLc7GRPCo8JYY6553?usp=drive_link",//algebra 
                    3: "https://drive.google.com/drive/folders/1Zd5yGU0RftubSr3pZhwSU8tl7-LvnuwS?usp=drive_link",//fisica 
                    4: "https://drive.google.com/drive/folders/1B59avWxlVFFwl-PrGVetf79bDRhJyw99?usp=drive_link",//geometria 
                    5: "https://drive.google.com/drive/folders/1MTIGbmdWWZZFP6f7Aehqinp-tX5KYDOz?usp=drive_link",//quimica 
                    6: "https://drive.google.com/drive/folders/1pRmmdm2hulMV10CU8i93lrH9DXF129Bt?usp=drive_link" //trigonometria
                    },
            2027: { 1: "https://drive.google.com/drive/folders/18uITs86e72Nxmk9hiCSIOmSYGbxk13Hs?usp=drive_link",//aritmetica 
                    2: "https://drive.google.com/drive/folders/1Lw77nqwoMCk-HVNZV72kE2Y_rfMoQidv?usp=drive_link",//algebra 
                    3: "https://drive.google.com/drive/folders/1r2qm9bWExb2PCTnrXgnZcS0nWVVrHTkt?usp=drive_link",//fisica 
                    4: "https://drive.google.com/drive/folders/1wRG1B389WJH3rSYEIlSjbl8SLF_CPPMv?usp=drive_link",//geometria 
                    5: "https://drive.google.com/drive/folders/1UI6kp_CbB5ffBNUgg3mmuITm5ITV0GBF?usp=drive_link",//quimica 
                    6: "https://drive.google.com/drive/folders/1rti2HoXYg0RnchP8pMZ_SqKilZEfX-ze?usp=drive_link" //trigonometria
                }
        },
        "tomo-iv": {
            2026: { 1: "https://drive.google.com/drive/folders/1JVT_0Fw0Hkf3_26LCm8nfxPhaNVj_f5v?usp=drive_link",//aritmetica 
                    2: "https://drive.google.com/drive/folders/1dcL5g7vOKbCRu2XiQ37UXBd5DLfC3W8d?usp=drive_link",//algebra 
                    3: "https://drive.google.com/drive/folders/1Lfi-uLGd4HjOPXCvt3dE2D_OaW6BjOSS?usp=drive_link",//fisica 
                    4: "https://drive.google.com/drive/folders/1Qnpr3o9HY3WzS6Lz4oo-BkNALmEt3c3R?usp=drive_link",//geometria 
                    5: "https://drive.google.com/drive/folders/1rGHlNSVm0zSuJqG75nETnfCKkS3fKpt8?usp=drive_link",//quimica 
                    6: "https://drive.google.com/drive/folders/1qSmWHo9qAV3J0-_N3ND8Zmhr_qgAKwQB?usp=drive_link" //trigonometria
                    },
            2027: { 1: "https://drive.google.com/drive/folders/1nrphMiBRORwhfI0oPK57rTxDUY6AlmL8?usp=drive_link",//aritmetica 
                    2: "https://drive.google.com/drive/folders/1ruII7G5xzeHwBQKNMzZKlCFcMWUuy9HG?usp=drive_link",//algebra 
                    3: "https://drive.google.com/drive/folders/13892vYLjBK5ZabMmgn7oH_JhMFWVKfu8?usp=drive_link",//fisica 
                    4: "https://drive.google.com/drive/folders/13BhS-qI1lrs2O31Si7GHhrxiWq8HoGzd?usp=drive_link",//geometria 
                    5: "https://drive.google.com/drive/folders/1n4RkeAs2nupyiFkTc9-hcl7wBbVUSEXh?usp=drive_link",//quimica 
                    6: "https://drive.google.com/drive/folders/1w9EmsqSNnJK2Jj5avGK5BN6ecJljO2Sf?usp=drive_link" //trigonometria
                }
        },
        "tomo-v": {
            2026: { 1: "https://drive.google.com/drive/folders/164srGxXSce9UNOd2MLn4q1yAEmr4ismF?usp=drive_link",//aritmetica 
                    2: "https://drive.google.com/drive/folders/1Zj7UEi3oJrdJIRga27IQhc1_Nq6VY2lD?usp=drive_link",//algebra 
                    3: "https://drive.google.com/drive/folders/1q3hwltvu-7pIqNtp73jTs7thKABpYs96?usp=drive_link",//fisica 
                    4: "https://drive.google.com/drive/folders/1zXq7cdT2b5IfLE97UDIYeqsKgzSKoAvA?usp=drive_link",//geometria 
                    5: "https://drive.google.com/drive/folders/1YXN293djOdXAjn1lXV3p4aoDkmWkYKRe?usp=drive_link",//quimica 
                    6: "https://drive.google.com/drive/folders/1XeDIP2bw2MZAsos8BTTPAm-jWEJU3Mse?usp=drive_link" //trigonometria
                    },
            2027: { 1: "https://drive.google.com/drive/folders/1sRAAB2hLnDb69ru2N-a_Pc0QPvyfe4FS?usp=drive_link",//aritmetica 
                    2: "https://drive.google.com/drive/folders/1iSL_mdDol4Q6jbO_HxpADhEcKjR3tqK-?usp=drive_link",//algebra 
                    3: "https://drive.google.com/drive/folders/178pNBHFLvie_rjlyRRgCWnQp37eW5r25?usp=drive_link",//fisica 
                    4: "https://drive.google.com/drive/folders/1lCLuRj2HDEa_zzllnu5OPnDUuU-G1NWr?usp=drive_link",//geometria 
                    5: "https://drive.google.com/drive/folders/1zPinM5bag6cG7mwgzbC6amMJZtIdc7Ww?usp=drive_link",//quimica 
                    6: "https://drive.google.com/drive/folders/1bncJxS2rfmCmZWJ7HnrMofGGANFFWM2R?usp=drive_link" //trigonometria
                }
        },
        "tomo-vi": {
            2026: { 1: "https://drive.google.com/drive/folders/1uc8pNX9UmSNqub9XdM9mANb0EVWc8pag?usp=drive_link",//aritmetica 
                    2: "https://drive.google.com/drive/folders/1Bp6Lu0kho7gNXnTIUvHtDKmL3Izuz8qK?usp=drive_link",//algebra 
                    3: "https://drive.google.com/drive/folders/11wiYt7On_x7Q5eW1iIkslbxoQJWbnSmr?usp=drive_link",//fisica 
                    4: "https://drive.google.com/drive/folders/1KXV7zg50M7r9UAHRENoLKLcjKVuLde1m?usp=drive_link",//geometria 
                    5: "https://drive.google.com/drive/folders/1OMW2SuuiS-p-dzwdcyPhlYyRZJWNZYf-?usp=drive_link",//quimica 
                    6: "https://drive.google.com/drive/folders/1N80e4zj36gvbCSKFNTd29xgcFu6AhtAO?usp=drive_link" //trigonometria
                    },
            2027: { 1: "https://drive.google.com/drive/folders/1UcuJmXysoCqY9GNfrE_VMnN7Wm6pdtmt?usp=drive_link",//aritmetica 
                    2: "https://drive.google.com/drive/folders/1uvV_xG5gZiKi8QxBa7Nu34sjgyJCAfmL?usp=drive_link",//algebra 
                    3: "https://drive.google.com/drive/folders/1lBZuQjJi0veKuztLv4j1Q0pWVRKZphme?usp=drive_link",//fisica 
                    4: "https://drive.google.com/drive/folders/16nrRxiAxkC2MddKWJgMB-QOAoTcnxoTv?usp=drive_link",//geometria 
                    5: "https://drive.google.com/drive/folders/1-aqyS7FY5ntf1JgadDXYmq04sCW2MMPw?usp=drive_link",//quimica 
                    6: "https://drive.google.com/drive/folders/1qDtP2AUxkNFCPGV_4_mrywTwzDEdAG6d?usp=drive_link" //trigonometria
                }
        },
        "tomo-vii": {
            2026: { 1: "https://drive.google.com/drive/folders/1TyY1obeu2zyMu6qyurpCM2hSm-fFH4Mm?usp=drive_link",//aritmetica 
                    2: "https://drive.google.com/drive/folders/1Xd-CkYo7P-u541A-KSkzCk9ngOYGDFS4?usp=drive_link",//algebra 
                    3: "https://drive.google.com/drive/folders/1FFNsJlbeTC2KtIm4OoC9ZVgWI-vn13TM?usp=drive_link",//fisica 
                    4: "https://drive.google.com/drive/folders/1Yyixea8o9LDmYhXcPCXcaYCPNS_a8Ng5?usp=drive_link",//geometria 
                    5: "https://drive.google.com/drive/folders/1SPMItUSBS-DyUSBgCyeKOjCDcQbyQLDC?usp=drive_link",//quimica 
                    6: "https://drive.google.com/drive/folders/1v-sMD4M59YpBvA31Qamg7-0aRHoKZdqG?usp=drive_link" //trigonometria
                    },
            2027: { 1: "https://drive.google.com/drive/folders/1DAYUoG7sDClBl2EiakaONXWih2r77VLU?usp=drive_link",//aritmetica 
                    2: "https://drive.google.com/drive/folders/1PVUfZlg-ZfdnTBZd1cOWeTqDJMeByVuK?usp=drive_link",//algebra 
                    3: "https://drive.google.com/drive/folders/1PfP8UMAs0OJnhk6cL1yUkHtFcziY8B07?usp=drive_link",//fisica 
                    4: "https://drive.google.com/drive/folders/1bMfznIqMwhjB0xrfN-Z7tUO8L5AIyGPQ?usp=drive_link",//geometria 
                    5: "https://drive.google.com/drive/folders/1-1cFcBjixlLhxm98GBGr7Bz8EIx-Tku5?usp=drive_link",//quimica 
                    6: "https://drive.google.com/drive/folders/1mx-LVte_9DLhNipBXcXgvGnrr1gvzfsJ?usp=drive_link" //trigonometria
                }
        },
        "tomo-viii": {
            2026: { 1: "https://drive.google.com/drive/folders/1uX9FvyqEvklcSUFU5egLEpJbV2M4Sg9F?usp=drive_link",//aritmetica 
                    2: "https://drive.google.com/drive/folders/1U3x31EfDTbXoCf_-z-SYUnytHwJFE-nc?usp=drive_link",//algebra 
                    3: "https://drive.google.com/drive/folders/1u2WqEfVpNJ806krcgbLKznIQnHdrbg9J?usp=drive_link",//fisica 
                    4: "https://drive.google.com/drive/folders/1mT6StG6zoRLFrTqboaxcJIXX9DeySr_-?usp=drive_link",//geometria 
                    5: "https://drive.google.com/drive/folders/1DQcjt3MpTKbNCH7BCa76X8DUsDSJzXdp?usp=drive_link",//quimica 
                    6: "https://drive.google.com/drive/folders/124WSMWYQjUmXd27Ej_P1oslMMhF2WAAe?usp=drive_link" //trigonometria
                    },
            2027: { 1: "https://drive.google.com/drive/folders/1em1F8UMfjZT5VL5Yh-VNtI4rIe99anTZ?usp=drive_link",//aritmetica 
                    2: "https://drive.google.com/drive/folders/1Yx5IIVtXMxNoPwuPJZlFsxMoatjwZTYT?usp=drive_link",//algebra 
                    3: "https://drive.google.com/drive/folders/1MJm9OOKZ_471UCnEColH0BnlvG0HnF83?usp=drive_link",//fisica 
                    4: "https://drive.google.com/drive/folders/1b-wHuro4WDPhu04mjyVCU53TyY7EAgpk?usp=drive_link",//geometria 
                    5: "https://drive.google.com/drive/folders/1zKhh16wlPPR_soAF6h2CjBGYTpOnv_Nc?usp=drive_link",//quimica 
                    6: "https://drive.google.com/drive/folders/1bfoN9f9cgO_FGbVV9-U4muAKYDm8-noT?usp=drive_link" //trigonometria
                }
        }
    }
};

// ===== STATE =====
let currentYear = 2026;
let currentTomo = "tomo-i";

// ===== DOM REFS =====
const tomoContainer = document.getElementById("tomo-buttons");
const coursesContainer = document.getElementById("courses-container");
const currentSelector = document.getElementById("current-selector");
const currentYearSpan = document.getElementById("current-year");
const coursesCountSpan = document.getElementById("courses-count");

// ===== RENDER =====
function renderTomos() {
    tomoContainer.innerHTML = "";
    coursesData.tomos.forEach((tomo) => {
        const btn = document.createElement("button");
        btn.className = `selector-btn ${tomo.id === currentTomo ? "active" : ""}`;
        btn.dataset.id = tomo.id;
        btn.innerHTML = `<i class="fas fa-book"></i> ${tomo.name}`;
        btn.addEventListener("click", () => {
            currentTomo = tomo.id;
            renderTomos();
            renderCourses();
        });
        tomoContainer.appendChild(btn);
    });
}

function renderCourses() {
    const yearLinks = coursesData.driveLinks[currentTomo]?.[currentYear] || {};
    coursesContainer.innerHTML = "";

    coursesData.courses.forEach((course) => {
        const link = yearLinks[course.id] || "#";
        const card = document.createElement("div");
        card.className = "course-card";

        card.innerHTML = `
            <div class="card-tags">
                <span class="tomo-tag">${currentTomo.replace("-", " ").toUpperCase()}</span>
                <span class="year-tag">${currentYear}</span>
            </div>
            <div class="course-logo">
                <i class="${course.icon}" style="color:${course.color}"></i>
            </div>
            <div class="course-content">
                <h3>${course.name}</h3>
                <p>${course.description}</p>
                <a href="${link}" target="_blank" class="drive-link">
                    <i class="fab fa-google-drive"></i> Acceder al Material
                </a>
            </div>
        `;
        coursesContainer.appendChild(card);
    });

    // Update info bar
    const tomoName = coursesData.tomos.find(t => t.id === currentTomo)?.name || "Tomo I";
    currentSelector.innerHTML = `<i class="fas fa-book"></i> <span>${tomoName} · ${currentYear}</span>`;
    currentYearSpan.textContent = currentYear;
    coursesCountSpan.textContent = coursesData.courses.length;
}

// ===== TABS =====
document.querySelectorAll(".tab").forEach((tab) => {
    tab.addEventListener("click", () => {
        document.querySelectorAll(".tab").forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        currentYear = parseInt(tab.dataset.year);
        renderCourses();
    });
});

// ===== INIT =====
renderTomos();
renderCourses();

// ===== BODY FADE IN =====
document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("loaded");
});


// ============================================================
// EFECTO DE CARGA
// ============================================================

document.addEventListener("DOMContentLoaded", () => {
    document.body.classList.add("loaded");
});

// ============================================================
// SCRIPT PARA ACTUALIZAR EL IFRAME SI ES NECESARIO
// ============================================================

// Si quieres cambiar la carpeta dinámicamente, puedes usar esta función
function cambiarCarpetaDrive(folderId, folderName) {
    const iframe = document.querySelector('.drive-iframe-container iframe');
    const currentFolder = document.querySelector('.drive-breadcrumb .current-folder');
    const infoBar = document.querySelector('.drive-info-bar span:first-child');
    
    if (iframe) {
        iframe.src = `https://drive.google.com/embeddedfolderview?id=${folderId}#grid`;
    }
    
    if (currentFolder) {
        currentFolder.textContent = folderName || 'Tomo I';
    }
    
    if (infoBar) {
        infoBar.innerHTML = `<i class="fas fa-folder"></i> Carpeta: Material 5to UNI - ${folderName || 'Tomo I'}`;
    }
}

// Ejemplo de uso (descomentar para probar):
// cambiarCarpetaDrive('1bt6BRPtEhyszC3lqudKVnvPWuFAdmG1h', 'Tomo I');
