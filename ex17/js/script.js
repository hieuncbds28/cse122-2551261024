// Bài 17 — Client-side validation cho form "Đăng ký tài khoản".

const form = document.getElementById("signup-form");
const statusEl = document.getElementById("form-status");
const nameInput = document.getElementById("full-name");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmInput = document.getElementById("confirm");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s.]{2,}$/;
let submitted = false;

const rules = [
  {
    input: nameInput,
    message: document.getElementById("msg-full-name"),
    touched: false,
    check: (value) => {
      if (value.trim() === "") return "Không được để trống";
      if (value.trim().length < 2) return "Họ và tên phải có ít nhất 2 ký tự";
      return null;
    }
  },
  {
    input: emailInput,
    message: document.getElementById("msg-email"),
    touched: false,
    check: (value) => {
      const text = value.trim();
      if (text === "") return "Không được để trống";
      if (!text.includes("@")) return "Email không hợp lệ (thiếu ký tự @)";
      if (!emailPattern.test(text)) return "Email không hợp lệ (thiếu tên miền)";
      return null;
    }
  },
  {
    input: passwordInput,
    message: document.getElementById("msg-password"),
    touched: false,
    check: (value) => {
      if (value === "") return "Không được để trống";
      if (value.length < 6) return "Mật khẩu phải có ít nhất 6 ký tự";
      return null;
    }
  },
  {
    input: confirmInput,
    message: document.getElementById("msg-confirm"),
    touched: false,
    check: (value) => {
      if (value === "") return "Mật khẩu nhập lại không được để trống";
      if (value !== passwordInput.value) return "Mật khẩu nhập lại chưa khớp với mật khẩu ở trên";
      return null;
    }
  }
];

const fieldConfirm = rules.find((field) => field.input === confirmInput);

const validate = (field) => {
  const error = field.check(field.input.value);
  const chuaPhanHoi = field.input.value === "" && !submitted && !field.touched;

  if (chuaPhanHoi) {
    field.input.classList.remove("invalid", "valid");
    field.input.removeAttribute("aria-invalid");
    field.message.className = "message";
    field.message.textContent = "";
    return error === null;
  }

  field.input.classList.toggle("invalid", error !== null);
  field.input.classList.toggle("valid", error === null);
  field.input.setAttribute("aria-invalid", String(error !== null));

  if (error === null) {
    field.message.className = "message valid";
    field.message.textContent = "✓ Hợp lệ";
  } else {
    field.message.className = "message invalid";
    field.message.textContent = `✗ ${error}`;
  }

  return error === null;
};

const validateForm = () => rules.reduce((isValid, field) => validate(field) && isValid, true);

rules.forEach((field) => {
  field.input.addEventListener("input", () => {
    validate(field);
    if (field.input === passwordInput && confirmInput.value !== "") {
      validate(fieldConfirm);
    }
  });

  field.input.addEventListener("blur", () => {
    field.touched = true;
    validate(field);
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  submitted = true;

  if (validateForm()) {
    statusEl.className = "status valid";
    statusEl.textContent = "✓ Dữ liệu hợp lệ — biểu mẫu đã sẵn sàng gửi.";
  } else {
    statusEl.className = "status invalid";
    statusEl.textContent = "✗ Vui lòng sửa các ô đang báo lỗi bên dưới.";
    const firstInvalid = rules.find((field) => field.input.classList.contains("invalid"));
    if (firstInvalid) {
      firstInvalid.input.focus();
    }
  }
});
