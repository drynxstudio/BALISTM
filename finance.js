// --- FORMAT MATA UANG ---
const formatRp = (angka) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
}

// --- FUNGSI LOAD DASHBOARD DATA ---
async function loadDashboard() {
    const loadingEl = document.getElementById('loading');
    loadingEl.style.display = 'block';

    const response = await fetchAPI('getDashboardData');
    
    if (response) {
        document.getElementById('saldoValue').innerText = formatRp(response.saldo);
        document.getElementById('incomeValue').innerText = formatRp(response.totalPemasukan);
        document.getElementById('expenseValue').innerText = formatRp(response.totalPengeluaran);
    }
    
    loadingEl.style.display = 'none';
}

// --- MODAL HANDLING ---
const modal = document.getElementById('expenseModal');
const statusEl = document.getElementById('expenseStatus');
const btnQuickExp = document.getElementById('quickExpenseBtn');

if (btnQuickExp) {
    btnQuickExp.onclick = () => {
        modal.style.display = 'block';
        document.getElementById('expDate').valueAsDate = new Date(); // Default hari ini
        statusEl.style.display = 'none';
    }
}

function closeExpenseModal() {
    modal.style.display = 'none';
    document.getElementById('quickExpenseForm').reset();
}

// --- SUBMIT PENGELUARAN ---
document.getElementById('quickExpenseForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    
    // UI: Tampilkan Status Loading
    statusEl.innerText = 'Menyimpan data...';
    statusEl.className = 'status-msg status-loading';
    statusEl.style.display = 'block';
    document.getElementById('btnSaveExpense').disabled = true;

    // Ambil Data dari Form
    const expenseData = {
        date: document.getElementById('expDate').value,
        project_id: document.getElementById('expProject').value,
        category: document.getElementById('expCategory').value,
        description: document.getElementById('expDescription').value,
        amount: document.getElementById('expAmount').value
    };

    // Kirim ke API
    const result = await fetchAPI('addExpense', 'POST', expenseData);

    // UI: Tampilkan Hasil
    document.getElementById('btnSaveExpense').disabled = false;
    
    if (result && result.status === 'success') {
        statusEl.innerText = 'Data berhasil disimpan.';
        statusEl.className = 'status-msg status-success';
        document.getElementById('quickExpenseForm').reset();
        
        // Refresh dashboard untuk melihat saldo terbaru
        loadDashboard(); 
        
        // Tutup modal otomatis setelah 2 detik
        setTimeout(() => closeExpenseModal(), 2000);
    } else {
        statusEl.innerText = result ? result.message : 'Data belum tersimpan. Silakan coba kembali.';
        statusEl.className = 'status-msg status-error';
    }
});

// Panggil dashboard load saat aplikasi pertama dibuka
window.onload = () => {
    loadDashboard();
};
