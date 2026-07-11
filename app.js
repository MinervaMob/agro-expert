/**
 * app.js - AgroExpert Application Logic
 * 
 * Modul ini menangani antarmuka pengguna (UI) dan logika Sistem Pakar
 * menggunakan metode Forward Chaining untuk mendiagnosis penyakit tanaman padi.
 */

// ==========================================
// 1. BASIS PENGETAHUAN (KNOWLEDGE BASE)
// ==========================================

// Daftar Fakta (Gejala) yang bisa diobservasi
const symptoms = [
    { id: 'G01', text: 'Daun berubah warna menjadi kelabu atau hijau keabu-abuan.' },
    { id: 'G02', text: 'Helaian daun mengering dan melipat atau menggulung.' },
    { id: 'G03', text: 'Tanaman tampak layu mendadak seperti tersiram air panas.' },
    { id: 'G04', text: 'Pertumbuhan tanaman menjadi kerdil.' },
    { id: 'G05', text: 'Daun menguning hingga berwarna jingga (oranye) dari pucuk ke pangkal.' },
    { id: 'G06', text: 'Jumlah anakan padi berkurang drastis (sedikit).' },
    { id: 'G07', text: 'Terdapat bercak kecoklatan dengan bentuk khas belah ketupat pada helaian daun.' },
    { id: 'G08', text: 'Leher malai padi membusuk, berwarna kehitaman, dan mudah patah.' },
    { id: 'G09', text: 'Muncul bercak berbentuk oval atau elips pada area pelepah daun bagian bawah.' },
    { id: 'G10', text: 'Terdapat banyak bercak coklat kecil secara merata pada satu helai daun.' },
    { id: 'G11', text: 'Anakan padi bertambah sangat banyak sehingga menyerupai rumput.' },
    { id: 'G12', text: 'Daun terlihat sempit, pendek, kaku, dan tumbuh sangat tegak.' }
];

// ==========================================
// 2. MESIN INFERENSI (INFERENCE ENGINE)
// ==========================================

/**
 * Fungsi Inference Engine menggunakan metode Forward Chaining.
 * Forward Chaining adalah metode pencarian/penarikan kesimpulan yang bekerja 
 * maju dari fakta-fakta yang diketahui menuju ke konklusi (diagnosis).
 * 
 * @param {Object} facts - Objek yang berisi fakta-fakta (gejala) yang dialami user.
 *                         Contoh: { G1: true, G2: true, ... }
 * @returns {Object} - Objek hasil diagnosis yang berisi nama penyakit dan solusinya.
 */
function forwardChainingInference(facts) {
    // ----------------------------------------------------------------------
    // PROSES EVALUASI ATURAN (RULES EVALUATION)
    // Sistem mengevaluasi setiap aturan berdasarkan fakta yang diberikan.
    // Jika bagian "IF" (premis) dari suatu aturan terpenuhi, 
    // maka bagian "THEN" (konklusi) akan dieksekusi.
    // ----------------------------------------------------------------------

    // RULE 1: Hawar Daun Bakteri (Kresek)
    if (facts['G01'] === true && facts['G02'] === true && facts['G03'] === true) {
        return {
            diagnosis: "Hawar Daun Bakteri (Kresek)",
            solution: "Keringkan petakan sawah sementara waktu, gunakan pupuk nitrogen secara berimbang (jangan berlebihan), dan aplikasikan bakterisida berbahan aktif tembaga."
        };
    }

    // RULE 2: Penyakit Tungro
    if (facts['G04'] === true && facts['G05'] === true && facts['G06'] === true) {
        return {
            diagnosis: "Penyakit Tungro",
            solution: "Cabut dan musnahkan tanaman yang sudah terinfeksi, lalu segera kendalikan populasi wereng hijau menggunakan insektisida yang direkomendasikan."
        };
    }

    // RULE 3: Blas Padi (Busuk Leher)
    if (facts['G07'] === true && facts['G08'] === true) {
        return {
            diagnosis: "Blas Padi (Busuk Leher)",
            solution: "Hindari pemupukan Nitrogen secara berlebihan pada fase vegetatif, pastikan jarak tanam tidak terlalu rapat (gunakan sistem jajar legowo), dan aplikasikan fungisida sistemik."
        };
    }

    // RULE 4: Busuk Pelepah
    if (facts['G09'] === true) {
        return {
            diagnosis: "Busuk Pelepah",
            solution: "Keringkan sawah hingga tanah agak retak sebelum dialiri air lagi, kurangi kelembapan sawah, dan semprotkan fungisida."
        };
    }

    // RULE 5: Bercak Coklat (Brown Spot)
    if (facts['G10'] === true) {
        return {
            diagnosis: "Bercak Coklat (Brown Spot)",
            solution: "Lakukan perbaikan nutrisi tanah dengan pupuk kalium (K) yang cukup dan rendam benih di air hangat sebelum disemai pada musim tanam berikutnya untuk membunuh spora jamur."
        };
    }

    // RULE 6: Kerdil Rumput
    if (facts['G04'] === true && facts['G11'] === true && facts['G12'] === true) {
        return {
            diagnosis: "Kerdil Rumput",
            solution: "Lakukan sanitasi sisa tanaman padi sebelumnya, gunakan varietas tahan wereng coklat, dan lakukan penanaman serempak."
        };
    }

    // ----------------------------------------------------------------------
    // RULE 7: DEFAULT (Tanaman Sehat / Gejala Tidak Spesifik)
    // Jika tidak ada kombinasi gejala yang memenuhi Rules di atas,
    // maka sistem mengambil kesimpulan default.
    // ----------------------------------------------------------------------
    return {
        diagnosis: "Tanaman Sehat / Gejala Tidak Spesifik",
        solution: "Lakukan perawatan rutin, pastikan pengairan seimbang, dan observasi kembali 3-5 hari ke depan."
    };
}


// ==========================================
// 3. LOGIKA ANTARMUKA (UI LOGIC)
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const landingPage = document.getElementById('landing-page');
    const consultationPage = document.getElementById('consultation-page');
    const resultPage = document.getElementById('result-page');
    
    const btnStart = document.getElementById('btn-start');
    const btnRestart = document.getElementById('btn-restart');
    
    // Wizard DOM Elements
    const wizardContainer = document.getElementById('wizard-container');
    const progressText = document.getElementById('progress-text');
    const progressFill = document.getElementById('progress-fill');
    const btnPrevQuestion = document.getElementById('btn-prev-question');
    const btnFinishDiagnosis = document.getElementById('btn-finish-diagnosis');
    
    // Result DOM Elements
    const selectedSymptomsList = document.getElementById('selected-symptoms-list');
    const diagnosisNameElement = document.getElementById('diagnosis-name');
    const diagnosisSolutionElement = document.getElementById('diagnosis-solution');

    // State
    let currentStep = 0;
    let userAnswers = {};

    // Fungsi Navigasi Halaman Utama
    function showPage(pageElement) {
        landingPage.classList.remove('active-section');
        consultationPage.classList.remove('active-section');
        resultPage.classList.remove('active-section');
        pageElement.classList.add('active-section');
        window.scrollTo(0, 0);
    }

    // Fungsi Render Step pada Wizard
    function renderStep(index) {
        // Reset action buttons visibility
        btnFinishDiagnosis.style.display = 'none';
        btnPrevQuestion.textContent = index === 0 ? "Batal" : "Kembali";
        
        if (index < symptoms.length) {
            // Tampilkan pertanyaan
            const symptom = symptoms[index];
            const progressPercent = (index / symptoms.length) * 100;
            
            progressText.textContent = `Pertanyaan ${index + 1} dari ${symptoms.length}`;
            progressFill.style.width = `${progressPercent}%`;
            
            wizardContainer.innerHTML = `
                <div class="wizard-question">
                    ${symptom.text}
                </div>
                <div class="wizard-options">
                    <button type="button" class="btn btn-primary btn-option" id="ans-yes">Ya</button>
                    <button type="button" class="btn btn-secondary btn-option" id="ans-no">Tidak</button>
                </div>
            `;
            
            // Event listener untuk tombol Ya/Tidak
            document.getElementById('ans-yes').addEventListener('click', () => handleAnswer(symptom.id, true));
            document.getElementById('ans-no').addEventListener('click', () => handleAnswer(symptom.id, false));
        } else {
            // Semua pertanyaan selesai
            progressText.textContent = "Observasi Selesai";
            progressFill.style.width = "100%";
            
            wizardContainer.innerHTML = `
                <div class="wizard-completion">
                    <h3>Semua Gejala Telah Diobservasi</h3>
                    <p>Klik tombol di bawah ini untuk melihat hasil analisis dari sistem pakar.</p>
                </div>
            `;
            
            btnFinishDiagnosis.style.display = 'inline-flex';
        }
    }

    // Handle jawaban user
    function handleAnswer(symptomId, isYes) {
        userAnswers[symptomId] = isYes;
        currentStep++;
        renderStep(currentStep);
    }

    // Event Listeners
    btnStart.addEventListener('click', () => {
        currentStep = 0;
        userAnswers = {};
        renderStep(currentStep);
        showPage(consultationPage);
    });

    btnPrevQuestion.addEventListener('click', () => {
        if (currentStep > 0) {
            currentStep--;
            renderStep(currentStep);
        } else {
            showPage(landingPage);
        }
    });

    btnRestart.addEventListener('click', () => {
        showPage(landingPage);
    });

    // Proses Hasil Akhir
    btnFinishDiagnosis.addEventListener('click', () => {
        const trueSymptoms = [];
        
        symptoms.forEach(symptom => {
            if (userAnswers[symptom.id]) {
                trueSymptoms.push(`[${symptom.id}] ${symptom.text}`);
            }
        });

        // Jalankan Mesin Inferensi
        const result = forwardChainingInference(userAnswers);

        // Tampilkan Hasil di UI
        selectedSymptomsList.innerHTML = '';
        if (trueSymptoms.length > 0) {
            trueSymptoms.forEach(text => {
                const li = document.createElement('li');
                li.textContent = text;
                selectedSymptomsList.appendChild(li);
            });
        } else {
            const li = document.createElement('li');
            li.textContent = "Tidak ada gejala yang dialami.";
            selectedSymptomsList.appendChild(li);
        }

        diagnosisNameElement.textContent = result.diagnosis;
        diagnosisSolutionElement.textContent = result.solution;
        
        // Tentukan warna highlight
        const resultCard = diagnosisNameElement.parentElement;
        if (result.diagnosis === "Tanaman Sehat / Gejala Tidak Spesifik") {
            diagnosisNameElement.style.color = "var(--text-main)";
            resultCard.style.borderColor = "var(--border)";
            resultCard.style.background = "var(--glass-bg)";
        } else {
            diagnosisNameElement.style.color = "var(--primary)";
            resultCard.style.borderColor = "rgba(16, 185, 129, 0.3)";
            resultCard.style.background = "linear-gradient(145deg, rgba(16, 185, 129, 0.1), rgba(15, 23, 42, 0.8))";
        }

        showPage(resultPage);
    });
});
