function showError(id, message) {
  document.getElementById(id).innerText = message;
}

function clearErrors() {
  const errors = document.querySelectorAll(".error");
  errors.forEach((e) => (e.innerText = ""));
}

document
  .getElementById("commissionForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    clearErrors();

  const employeeId = document.getElementById("employeeId").value.trim();

  const locksStr = document.getElementById("Locks").value;
  const stocksStr = document.getElementById("Stocks").value;
  const barrelsStr = document.getElementById("Barrels").value;

  const locks = locksStr === "" ? NaN : Number(locksStr);
  const stocks = stocksStr === "" ? NaN : Number(stocksStr);
  const barrels = barrelsStr === "" ? NaN : Number(barrelsStr);

    let hasError = false;

    if (!employeeId) {
      showError("error-employeeId", "กรุณากรอกรหัสพนักงาน");
      hasError = true;
    } else if (employeeId.length > 9) {
      showError(
        "error-employeeId",
        "รหัสพนักงานต้องมีความยาวไม่เกิน 9 ตัวอักษร"
      );
      hasError = true;
    } else if (!/^\d+$/.test(employeeId)) {
      showError("error-employeeId", "รหัสพนักงานต้องเป็นตัวเลขเท่านั้น");
      hasError = true;
    }

      if (!Number.isFinite(locks) || !Number.isInteger(locks) || locks < 0 || locks > 70) {
    showError("error-locks", "ต้องเป็นจำนวนเต็มระหว่าง 0–70");
    hasError = true;
  }

  if (!Number.isFinite(stocks) || !Number.isInteger(stocks) || stocks < 0 || stocks > 80) {
    showError("error-stocks", "ต้องเป็นจำนวนเต็มระหว่าง 0–80");
    hasError = true;
  }

  if (!Number.isFinite(barrels) || !Number.isInteger(barrels) || barrels < 0 || barrels > 90) {
    showError("error-barrels", "ต้องเป็นจำนวนเต็มระหว่าง 0–90");
    hasError = true;
  }

    if (hasError) return;

    const sales = locks * 45 + stocks * 30 + barrels * 25;

    let commission = 0;
    if (sales <= 1000) {
      commission = sales * 0.1;
    } else if (sales <= 1800) {
      commission = 1000 * 0.1 + (sales - 1000) * 0.15;
    } else {
      commission = 1000 * 0.1 + 800 * 0.15 + (sales - 1800) * 0.2;
    }

    const latestResultContainer = document.getElementById(
      "latest-result-container"
    );
    latestResultContainer.innerHTML = `
        <div class="result-card">
            <h3>ผลคอมมิชชั่นล่าสุด</h3>
            <p><strong>รหัสพนักงาน:</strong> ${employeeId}</p>
            <p><strong>ยอดขายรวม:</strong> ${sales.toLocaleString()} $</p>
            <p><strong>คอมมิชชั่น:</strong> ${commission.toLocaleString()} $</p>
        </div>
    `;

//     document.getElementById("history-body").addEventListener("click", function (e) {
//   const btn = e.target.closest(".delete-btn");
//   if (!btn) return;

//   const row = btn.closest("tr");
//   const employeeId = row.querySelector("td")?.innerText || "";



//   row.remove();
// });

    const historyBody = document.getElementById("history-body");
    const row = document.createElement("tr");
    row.innerHTML = `
        <td>${employeeId}</td>
        <td>${sales.toLocaleString()} $</td>
        <td>${commission.toLocaleString()} $</td>
        <td><button type="button" class="delete-btn">ลบ</button></td>
    `;

    historyBody.prepend(row);
  });

  const deleteModal = document.getElementById("deleteModal");
const deleteMessage = document.getElementById("deleteMessage");
const cancelDelete = document.getElementById("cancelDelete");
const confirmDelete = document.getElementById("confirmDelete");

let rowToDelete = null;
let isDeleteAll = false;

function openDeleteModal(row) {
  rowToDelete = row;
  const employeeId = row.querySelector("td")?.innerText || "";
  deleteMessage.innerText = `ยืนยันการลบรายการของรหัสพนักงาน ${employeeId} ใช่ไหม?`;
  deleteModal.classList.add("show");
  deleteModal.setAttribute("aria-hidden", "false");
}

function closeDeleteModal() {
  rowToDelete = null;
  isDeleteAll = false;
  deleteModal.classList.remove("show");
  deleteModal.setAttribute("aria-hidden", "true");
}

const clearAllBtn = document.getElementById("clearAllBtn");
if (clearAllBtn) {
  clearAllBtn.addEventListener("click", function () {
    isDeleteAll = true;
    deleteMessage.innerText = "ยืนยันการลบประวัติทั้งหมดใช่ไหม?";
    deleteModal.classList.add("show");
    deleteModal.setAttribute("aria-hidden", "false");
  });
}

// ตอนกดปุ่มลบในตาราง
document.getElementById("history-body").addEventListener("click", function (e) {
  const btn = e.target.closest(".delete-btn");
  if (!btn) return;

  const row = btn.closest("tr");
  openDeleteModal(row);
});

cancelDelete.addEventListener("click", closeDeleteModal);

confirmDelete.addEventListener("click", function () {
  if (isDeleteAll) {
    document.getElementById("history-body").innerHTML = "";
  } else if (rowToDelete) {
    rowToDelete.remove();
  }
  closeDeleteModal();
});

// กดพื้นหลังเพื่อปิด
deleteModal.addEventListener("click", function (e) {
  if (e.target === deleteModal) closeDeleteModal();
});

// กด Esc เพื่อปิด
document.addEventListener("keydown", function (e) {
  if (e.key === "Escape" && deleteModal.classList.contains("show")) {
    closeDeleteModal();
  }
});
