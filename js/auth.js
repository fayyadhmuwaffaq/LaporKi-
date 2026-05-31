// LaporKi' - Authentication Engine

// 1. Session Verification
function checkAuth(requiredRole = "user") {
  const currentUser = getCurrentUser();
  
  if (!currentUser) {
    // Save current URL to redirect back after login
    localStorage.setItem("laporki_redirect_url", window.location.href);
    window.location.href = "login.html";
    return;
  }
  
  if (requiredRole && currentUser.role !== requiredRole) {
    if (currentUser.role === "admin") {
      window.location.href = "admin.html";
    } else {
      window.location.href = "dashboard.html";
    }
  }
}

function checkGuestOnly() {
  const currentUser = getCurrentUser();
  if (currentUser) {
    if (currentUser.role === "admin") {
      window.location.href = "admin.html";
    } else {
      window.location.href = "dashboard.html";
    }
  }
}

// 2. Register Process
function registerUser(name, email, phone, password, confirmPassword) {
  if (!name || !email || !phone || !password || !confirmPassword) {
    return { success: false, message: "Semua kolom pendaftaran wajib diisi!" };
  }
  
  if (password !== confirmPassword) {
    return { success: false, message: "Konfirmasi password tidak cocok!" };
  }
  
  const users = getUsers();
  const emailExists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
  
  if (emailExists) {
    return { success: false, message: "Email sudah terdaftar di sistem kami!" };
  }
  
  // Register the new user
  const newUser = {
    id: "u-" + Date.now(),
    name,
    email: email.toLowerCase(),
    phone,
    password,
    role: "user",
    avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=120" // default avatar
  };
  
  users.push(newUser);
  saveUsers(users);
  
  // Auto login
  setCurrentUser(newUser);
  return { success: true };
}

// 3. Login Process
function loginUser(email, password) {
  if (!email || !password) {
    return { success: false, message: "Email dan password wajib diisi!" };
  }
  
  const users = getUsers();
  const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
  
  if (!user) {
    return { success: false, message: "Email atau password salah!" };
  }
  
  setCurrentUser(user);
  return { success: true, role: user.role };
}
