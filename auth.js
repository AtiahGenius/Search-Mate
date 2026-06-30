/**
 * SearchMate — Authentication & Session Manager
 * Manages user sessions, roles, and access control via sessionStorage.
 */

const Auth = (() => {
  const SESSION_KEY = 'searchmate_session';

  // Store full user object in session
  function setSession(user) {
    const sanitized = { ...user };
    delete sanitized.password;
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(sanitized));
  }

  function getSession() {
    try {
      const raw = sessionStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }

  function clearSession() {
    sessionStorage.removeItem(SESSION_KEY);
  }

  function login(email, password) {
    const user = DB.getUserByEmail(email);
    if (!user) throw new Error('No account found with this email address.');
    if (user.password !== password) throw new Error('Incorrect password. Please try again.');
    setSession(user);
    DB.logActivity(user.id, 'LOGIN', `${user.firstName} logged in`);
    return user;
  }

  function register(data) {
    const { email, password, firstName, lastName, phone, role } = data;
    if (!email || !password || !firstName || !lastName) throw new Error('All required fields must be filled.');
    if (password.length < 8) throw new Error('Password must be at least 8 characters.');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error('Please enter a valid email address.');

    const roleObj = DB.getRoleByName(role || 'TENANT');
    if (!roleObj) throw new Error('Invalid role.');

    const newUser = DB.createUser({ email, password, firstName, lastName, phone: phone || '', roleId: roleObj.id });
    setSession(newUser);
    DB.logActivity(newUser.id, 'REGISTER', `New ${role || 'TENANT'} registered: ${firstName} ${lastName}`);
    return newUser;
  }

  function logout() {
    const user = getSession();
    if (user) DB.logActivity(user.id, 'LOGOUT', `${user.firstName} logged out`);
    clearSession();
  }

  function isLoggedIn() {
    return getSession() !== null;
  }

  function getRole() {
    const session = getSession();
    if (!session) return null;
    const role = DB.getRoleById(session.roleId);
    return role ? role.name : null;
  }

  function isAdmin() { return getRole() === 'ADMIN'; }
  function isLandlord() { return getRole() === 'LANDLORD'; }
  function isTenant() { return getRole() === 'TENANT'; }
  function isAdminOrLandlord() { const r = getRole(); return r === 'ADMIN' || r === 'LANDLORD'; }

  function currentUser() {
    const session = getSession();
    if (!session) return null;
    // Return fresh copy from DB
    return DB.getUserById(session.id) || session;
  }

  // Guard: redirect if not authenticated
  function requireAuth(redirectTo = 'login.html') {
    if (!isLoggedIn()) {
      window.location.href = redirectTo;
      return false;
    }
    return true;
  }

  // Guard: redirect if not specific role
  function requireRole(roleName, redirectTo = 'index.html') {
    if (!isLoggedIn() || getRole() !== roleName) {
      window.location.href = redirectTo;
      return false;
    }
    return true;
  }

  // Guard: redirect if already logged in
  function requireGuest(redirectTo = null) {
    if (isLoggedIn()) {
      const role = getRole();
      const dest = redirectTo || (role === 'ADMIN' ? 'admin-dashboard.html' : role === 'LANDLORD' ? 'landlord-dashboard.html' : 'tenant-dashboard.html');
      window.location.href = dest;
      return false;
    }
    return true;
  }

  function getFullName() {
    const u = getSession();
    return u ? `${u.firstName} ${u.lastName}` : 'Guest';
  }

  function getInitials() {
    const u = getSession();
    return u ? `${u.firstName[0]}${u.lastName[0]}`.toUpperCase() : 'G';
  }

  return {
    login, register, logout,
    isLoggedIn, getRole, isAdmin, isLandlord, isTenant, isAdminOrLandlord,
    currentUser, getSession, setSession,
    requireAuth, requireRole, requireGuest,
    getFullName, getInitials,
  };
})();
