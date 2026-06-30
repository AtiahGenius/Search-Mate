/**
 * SearchMate — LocalStorage Relational Database
 * Simulates a normalized relational database engine in the browser.
 * Tables: users, roles, properties, inquiries, amenities, notifications,
 *         searchHistory, savedProperties, reports, activityLogs
 */

const DB_KEY = 'searchmate_db_v2';

// ── SEED DATA ──────────────────────────────────────────────────────────────
const SEED = {
  roles: [
    { id: 'r1', name: 'ADMIN' },
    { id: 'r2', name: 'LANDLORD' },
    { id: 'r3', name: 'TENANT' },
  ],
  users: [
    { id: 'u1', email: 'admin@searchmate.com', password: 'Password123', firstName: 'Emmanuel', lastName: 'Osei', phone: '+233241234567', roleId: 'r1', department: 'Platform Operations', createdAt: '2026-01-01T08:00:00Z' },
    { id: 'u2', email: 'kwame@searchmate.com', password: 'Password123', firstName: 'Kwame', lastName: 'Mensah', phone: '+233247654321', roleId: 'r2', companyName: 'Mensah Properties Ltd.', isVerified: true, rating: 4.8, createdAt: '2026-01-05T10:00:00Z' },
    { id: 'u3', email: 'abena@searchmate.com', password: 'Password123', firstName: 'Abena', lastName: 'Gyasi', phone: '+233501122334', roleId: 'r2', companyName: 'Abena Enclave Homes', isVerified: false, rating: 4.2, createdAt: '2026-01-12T09:00:00Z' },
    { id: 'u4', email: 'tenant1@searchmate.com', password: 'Password123', firstName: 'Kofi', lastName: 'Annan', phone: '+233209876543', roleId: 'r3', createdAt: '2026-02-01T14:00:00Z' },
    { id: 'u5', email: 'tenant2@searchmate.com', password: 'Password123', firstName: 'Esi', lastName: 'Addison', phone: '+233245556667', roleId: 'r3', createdAt: '2026-02-14T11:00:00Z' },
    { id: 'u6', email: 'yaw@searchmate.com', password: 'Password123', firstName: 'Yaw', lastName: 'Boateng', phone: '+233550001234', roleId: 'r3', createdAt: '2026-03-01T16:00:00Z' },
  ],
  amenities: [
    { id: 'am1', name: 'WiFi', icon: 'fa-wifi' },
    { id: 'am2', name: 'Air Conditioning', icon: 'fa-snowflake' },
    { id: 'am3', name: 'ECG Electricity', icon: 'fa-bolt' },
    { id: 'am4', name: 'Borehole Water', icon: 'fa-faucet-drip' },
    { id: 'am5', name: 'Walled Gate', icon: 'fa-border-all' },
    { id: 'am6', name: 'Kitchen Cabinet', icon: 'fa-utensils' },
    { id: 'am7', name: 'Self ECG Meter', icon: 'fa-gauge-high' },
    { id: 'am8', name: 'Parking Space', icon: 'fa-square-parking' },
    { id: 'am9', name: 'Security Guard', icon: 'fa-shield-halved' },
    { id: 'am10', name: 'DSTV Ready', icon: 'fa-tv' },
    { id: 'am11', name: 'Veranda', icon: 'fa-tree' },
  ],
  properties: [
    {
      id: 'p1', landlordId: 'u2',
      title: 'Modern Single Room Self-Contain',
      description: 'A newly built single room self-contain apartment located close to the Doryumu Central Market. Features tiled floors, clean ceiling joints, internal kitchen cabinet, and private washroom. Reliable borehole water connection and ECG self-meter installed. Security walled gate with night lights. Highly recommended for working professionals or couples.',
      price: 350, type: 'Single Room', address: 'Market Street, Near Doryumu Central', location: 'Doryumu Central',
      bedrooms: 1, bathrooms: 1, hasKitchen: true, waterSource: 'Borehole', electricitySource: 'Grid',
      isFurnished: false, isAvailable: true, viewsCount: 154,
      amenityIds: ['am3','am4','am5','am6','am7'],
      images: ['https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=800&q=80'],
      createdAt: '2026-03-15T09:00:00Z',
    },
    {
      id: 'p2', landlordId: 'u2',
      title: 'Executive 2-Bedroom Apartment',
      description: 'Spacious 2-bedroom apartment at Shai Hills Gate area inside a gated community with 24-hour security guard. Modern bath fittings, large living area with separate dining. Fully furnished with high-speed WiFi, central AC, and reliable power. Ideal for families and long-term corporate stays. Close to Shai Hills Reserve and major transport links.',
      price: 850, type: 'Apartment', address: 'Shai Hills Vista, Osudoku Road', location: 'Shai Hills Area',
      bedrooms: 2, bathrooms: 2, hasKitchen: true, waterSource: 'Municipal', electricitySource: 'Grid',
      isFurnished: true, isAvailable: true, viewsCount: 210,
      amenityIds: ['am1','am2','am3','am4','am5','am6','am8','am9','am10'],
      images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=800&q=80'],
      createdAt: '2026-03-20T10:00:00Z',
    },
    {
      id: 'p3', landlordId: 'u3',
      title: 'Affordable Student Hostel Room',
      description: 'Perfect for students or young workers. Located at Enclave North, just a 5-minute walk to transport junctions. Private washroom included. Shared kitchen facilities available. Backup solar power ready for ECG outages. Very clean environment with CCTV monitoring. Monthly or semester billing available.',
      price: 180, type: 'Hostel', address: 'School Lane, Enclave North', location: 'Enclave North',
      bedrooms: 1, bathrooms: 1, hasKitchen: false, waterSource: 'Borehole', electricitySource: 'Solar',
      isFurnished: false, isAvailable: true, viewsCount: 98,
      amenityIds: ['am3','am4','am5','am7'],
      images: ['https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&w=800&q=80'],
      createdAt: '2026-03-25T11:00:00Z',
    },
    {
      id: 'p4', landlordId: 'u3',
      title: '3-Bedroom Osudoku Family Residence',
      description: 'Fully furnished luxury family home on Osudoku Road. Features high-speed WiFi, modern generator backup, polytank water system, fully fitted kitchen cabinets, and a beautiful private garden. Highly secure walled compound with electric fencing. Master bedroom has en-suite. 2 minutes from Osudoku Junction.',
      price: 1500, type: 'Apartment', address: 'Plot 42, Osudoku Road', location: 'Osudoku Road',
      bedrooms: 3, bathrooms: 3, hasKitchen: true, waterSource: 'Municipal', electricitySource: 'Generator',
      isFurnished: true, isAvailable: false, viewsCount: 312,
      amenityIds: ['am1','am2','am3','am4','am5','am6','am8','am9','am10','am11'],
      images: ['https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80','https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=800&q=80'],
      createdAt: '2026-04-01T08:00:00Z',
    },
    {
      id: 'p5', landlordId: 'u2',
      title: 'Cozy Studio Apartment — Shai Hills',
      description: 'Compact but well-finished studio apartment near Shai Hills Reserve. Open-plan layout with fitted kitchen corner, private bathroom, and ceiling fan. ECG meter self-managed. Polytank with weekly refill service included. Great natural ventilation and scenic views of the reserve from the veranda.',
      price: 480, type: 'Studio', address: 'Reserve View Rd, Shai Hills', location: 'Shai Hills Area',
      bedrooms: 1, bathrooms: 1, hasKitchen: true, waterSource: 'Borehole', electricitySource: 'Grid',
      isFurnished: true, isAvailable: true, viewsCount: 87,
      amenityIds: ['am3','am4','am6','am7','am11'],
      images: ['https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=800&q=80'],
      createdAt: '2026-04-10T12:00:00Z',
    },
    {
      id: 'p6', landlordId: 'u3',
      title: 'Budget Single Room — Enclave North',
      description: 'Affordable single room in a clean compound house at Enclave North. Shared bathroom facilities. Borehole water connection. ECG power with shared meter. Very close to schools, chop bars, and the Enclave Community Centre. Ideal for single working individuals.',
      price: 130, type: 'Single Room', address: 'Community Centre Road, Enclave North', location: 'Enclave North',
      bedrooms: 1, bathrooms: 1, hasKitchen: false, waterSource: 'Borehole', electricitySource: 'Grid',
      isFurnished: false, isAvailable: true, viewsCount: 55,
      amenityIds: ['am3','am4'],
      images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=800&q=80'],
      createdAt: '2026-04-18T15:00:00Z',
    },
  ],
  inquiries: [
    {
      id: 'i1', propertyId: 'p1', tenantId: 'u4',
      message: 'Hello, I am highly interested in renting this single room self-contain. Is it available for viewing this Saturday?',
      tenantPhone: '+233209876543', tenantEmail: 'tenant1@searchmate.com',
      status: 'PENDING', landlordReply: null, repliedAt: null,
      createdAt: '2026-06-01T10:00:00Z',
    },
    {
      id: 'i2', propertyId: 'p2', tenantId: 'u5',
      message: 'Hello Mr. Mensah, does the monthly rent include electricity charges?',
      tenantPhone: '+233245556667', tenantEmail: 'tenant2@searchmate.com',
      status: 'RESPONDED',
      landlordReply: 'No, ECG bills are managed via your own postpaid meter. You pay exactly what you consume each month.',
      repliedAt: '2026-06-02T15:30:00Z',
      createdAt: '2026-06-02T09:00:00Z',
    },
    {
      id: 'i3', propertyId: 'p5', tenantId: 'u6',
      message: 'Is the veranda accessible and how many units share this block?',
      tenantPhone: '+233550001234', tenantEmail: 'yaw@searchmate.com',
      status: 'PENDING', landlordReply: null, repliedAt: null,
      createdAt: '2026-06-10T14:00:00Z',
    },
  ],
  notifications: [
    { id: 'n1', userId: 'u2', title: 'New Inquiry Received', message: 'Kofi Annan has sent an inquiry about "Modern Single Room Self-Contain".', isRead: false, createdAt: '2026-06-01T10:02:00Z' },
    { id: 'n2', userId: 'u5', title: 'Landlord Replied', message: 'Kwame Mensah replied to your inquiry on "Executive 2-Bedroom Apartment".', isRead: true, createdAt: '2026-06-02T15:31:00Z' },
    { id: 'n3', userId: 'u2', title: 'New Inquiry Received', message: 'Yaw Boateng has sent an inquiry about "Cozy Studio Apartment".', isRead: false, createdAt: '2026-06-10T14:02:00Z' },
    { id: 'n4', userId: 'u1', title: 'New Landlord Registered', message: 'A new landlord "Abena Gyasi" has registered and is awaiting verification.', isRead: false, createdAt: '2026-01-12T09:02:00Z' },
  ],
  savedProperties: [
    { userId: 'u4', propertyId: 'p1', createdAt: '2026-06-01T08:00:00Z' },
    { userId: 'u4', propertyId: 'p2', createdAt: '2026-06-05T09:00:00Z' },
    { userId: 'u5', propertyId: 'p4', createdAt: '2026-06-08T10:00:00Z' },
  ],
  searchHistory: [
    { id: 'sh1', userId: 'u4', queryString: 'Single Room', filters: { location: 'Doryumu Central' }, createdAt: '2026-06-01T07:00:00Z' },
    { id: 'sh2', userId: 'u4', queryString: '2 Bedrooms', filters: { maxPrice: 1000 }, createdAt: '2026-06-01T07:30:00Z' },
    { id: 'sh3', userId: 'u5', queryString: 'Hostel', filters: { location: 'Enclave North' }, createdAt: '2026-06-05T12:00:00Z' },
    { id: 'sh4', userId: null, queryString: 'Apartment', filters: { isFurnished: true }, createdAt: '2026-06-08T18:00:00Z' },
  ],
  activityLogs: [
    { id: 'al1', userId: 'u1', action: 'ADMIN_LOGIN', details: 'Admin logged in', ip: '127.0.0.1', createdAt: '2026-06-23T08:00:00Z' },
    { id: 'al2', userId: 'u2', action: 'PROPERTY_CREATE', details: 'Created: Modern Single Room Self-Contain', ip: '127.0.0.1', createdAt: '2026-03-15T09:01:00Z' },
    { id: 'al3', userId: 'u4', action: 'PROPERTY_INQUIRE', details: 'Inquired about: Modern Single Room Self-Contain', ip: '127.0.0.1', createdAt: '2026-06-01T10:01:00Z' },
    { id: 'al4', userId: 'u2', action: 'INQUIRY_REPLY', details: 'Replied to inquiry i2', ip: '127.0.0.1', createdAt: '2026-06-02T15:30:00Z' },
    { id: 'al5', userId: 'u1', action: 'LANDLORD_VERIFY', details: 'Verified landlord: Kwame Mensah', ip: '127.0.0.1', createdAt: '2026-01-08T11:00:00Z' },
  ],
  reports: [
    {
      id: 'rp1', name: 'Platform Launch Report', type: 'MONTHLY', createdById: 'u1',
      data: { registrations: { tenants: 3, landlords: 2, admins: 1, total: 6 }, listings: { created: 6, available: 5, occupied: 1, total: 6 }, searches: { total: 15, popularKeywords: ['Single Room','2 Bedrooms','Hostel','Apartment','Studio'] }, inquiries: { total: 3, pending: 2, responded: 1 }, occupancyRate: 16.7 },
      createdAt: '2026-06-01T08:00:00Z',
    }
  ],
};

// ── DATABASE ENGINE ────────────────────────────────────────────────────────
const DB = (() => {
  // Initialize: load from localStorage or seed fresh data
  function init() {
    if (!localStorage.getItem(DB_KEY)) {
      localStorage.setItem(DB_KEY, JSON.stringify(SEED));
    }
  }

  function load() {
    try { return JSON.parse(localStorage.getItem(DB_KEY)); }
    catch { localStorage.setItem(DB_KEY, JSON.stringify(SEED)); return SEED; }
  }

  function save(data) {
    localStorage.setItem(DB_KEY, JSON.stringify(data));
  }

  function uid() {
    return 'id_' + Date.now().toString(36) + Math.random().toString(36).slice(2,7);
  }

  // ── ROLES ──
  function getRoles() { return load().roles; }
  function getRoleById(id) { return load().roles.find(r => r.id === id); }
  function getRoleByName(name) { return load().roles.find(r => r.name === name); }

  // ── USERS ──
  function getUsers() { return load().users; }
  function getUserById(id) { return load().users.find(u => u.id === id); }
  function getUserByEmail(email) { return load().users.find(u => u.email.toLowerCase() === email.toLowerCase()); }

  function createUser(data) {
    const db = load();
    if (db.users.find(u => u.email.toLowerCase() === data.email.toLowerCase())) {
      throw new Error('An account with this email already exists.');
    }
    const user = { id: uid(), ...data, createdAt: new Date().toISOString() };
    db.users.push(user);
    save(db);
    return user;
  }

  function updateUser(id, updates) {
    const db = load();
    const idx = db.users.findIndex(u => u.id === id);
    if (idx === -1) throw new Error('User not found');
    db.users[idx] = { ...db.users[idx], ...updates, updatedAt: new Date().toISOString() };
    save(db);
    return db.users[idx];
  }

  function deleteUser(id) {
    const db = load();
    const user = db.users.find(u => u.id === id);
    if (!user) throw new Error('User not found');
    if (user.roleId === 'r1') throw new Error('Cannot delete administrator accounts');
    db.users = db.users.filter(u => u.id !== id);
    // Cascade: remove related data
    db.properties = db.properties.filter(p => p.landlordId !== id);
    db.inquiries = db.inquiries.filter(i => i.tenantId !== id);
    db.savedProperties = db.savedProperties.filter(s => s.userId !== id);
    db.notifications = db.notifications.filter(n => n.userId !== id);
    save(db);
    return true;
  }

  function getLandlords() {
    return load().users.filter(u => u.roleId === 'r2');
  }

  function getTenants() {
    return load().users.filter(u => u.roleId === 'r3');
  }

  function verifyLandlord(id, state) {
    return updateUser(id, { isVerified: state });
  }

  // ── AMENITIES ──
  function getAmenities() { return load().amenities; }
  function getAmenitiesByIds(ids) { return load().amenities.filter(a => ids.includes(a.id)); }

  // ── PROPERTIES ──
  function getProperties(filters = {}) {
    let items = load().properties;
    const { keyword, location, type, minPrice, maxPrice, bedrooms, bathrooms, isFurnished, isAvailable, sortBy } = filters;

    if (keyword) {
      const kw = keyword.toLowerCase();
      items = items.filter(p => p.title.toLowerCase().includes(kw) || p.description.toLowerCase().includes(kw) || p.address.toLowerCase().includes(kw) || p.location.toLowerCase().includes(kw));
    }
    if (location && location !== '') items = items.filter(p => p.location === location);
    if (type && type !== '') items = items.filter(p => p.type === type);
    if (minPrice !== undefined && minPrice !== '') items = items.filter(p => p.price >= parseFloat(minPrice));
    if (maxPrice !== undefined && maxPrice !== '') items = items.filter(p => p.price <= parseFloat(maxPrice));
    if (bedrooms !== undefined && bedrooms !== '') items = items.filter(p => p.bedrooms >= parseInt(bedrooms));
    if (bathrooms !== undefined && bathrooms !== '') items = items.filter(p => p.bathrooms >= parseInt(bathrooms));
    if (isFurnished !== undefined && isFurnished !== '') items = items.filter(p => p.isFurnished === (isFurnished === true || isFurnished === 'true'));
    if (isAvailable !== undefined && isAvailable !== '') items = items.filter(p => p.isAvailable === (isAvailable === true || isAvailable === 'true'));

    // Sort
    if (sortBy === 'oldest') items.sort((a,b) => new Date(a.createdAt) - new Date(b.createdAt));
    else if (sortBy === 'price_asc') items.sort((a,b) => a.price - b.price);
    else if (sortBy === 'price_desc') items.sort((a,b) => b.price - a.price);
    else if (sortBy === 'views') items.sort((a,b) => b.viewsCount - a.viewsCount);
    else items.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)); // newest default

    return items;
  }

  function getPropertyById(id) { return load().properties.find(p => p.id === id); }

  function getPropertiesByLandlord(landlordId) {
    return load().properties.filter(p => p.landlordId === landlordId)
      .sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  function createProperty(data) {
    const db = load();
    const property = {
      id: uid(),
      ...data,
      viewsCount: 0,
      createdAt: new Date().toISOString(),
      isAvailable: data.isAvailable !== undefined ? data.isAvailable : true,
    };
    db.properties.push(property);
    save(db);
    logActivity(data.landlordId, 'PROPERTY_CREATE', `Created: ${property.title}`);
    return property;
  }

  function updateProperty(id, updates) {
    const db = load();
    const idx = db.properties.findIndex(p => p.id === id);
    if (idx === -1) throw new Error('Property not found');
    db.properties[idx] = { ...db.properties[idx], ...updates, updatedAt: new Date().toISOString() };
    save(db);
    return db.properties[idx];
  }

  function deleteProperty(id) {
    const db = load();
    if (!db.properties.find(p => p.id === id)) throw new Error('Property not found');
    db.properties = db.properties.filter(p => p.id !== id);
    db.inquiries = db.inquiries.filter(i => i.propertyId !== id);
    db.savedProperties = db.savedProperties.filter(s => s.propertyId !== id);
    save(db);
    return true;
  }

  function incrementViews(id) {
    const db = load();
    const idx = db.properties.findIndex(p => p.id === id);
    if (idx !== -1) { db.properties[idx].viewsCount++; save(db); }
  }

  // ── INQUIRIES ──
  function getInquiries() { return load().inquiries; }
  function getInquiryById(id) { return load().inquiries.find(i => i.id === id); }

  function getInquiriesByLandlord(landlordId) {
    const db = load();
    const landlordPropIds = db.properties.filter(p => p.landlordId === landlordId).map(p => p.id);
    return db.inquiries.filter(i => landlordPropIds.includes(i.propertyId))
      .sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  function getInquiriesByTenant(tenantId) {
    return load().inquiries.filter(i => i.tenantId === tenantId)
      .sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  function createInquiry(data) {
    const db = load();
    const property = db.properties.find(p => p.id === data.propertyId);
    if (!property) throw new Error('Property not found');
    const inquiry = { id: uid(), ...data, status: 'PENDING', landlordReply: null, repliedAt: null, createdAt: new Date().toISOString() };
    db.inquiries.push(inquiry);
    // Create notification for landlord
    db.notifications.push({
      id: uid(), userId: property.landlordId,
      title: 'New Property Inquiry',
      message: `You have a new inquiry on "${property.title}".`,
      isRead: false, createdAt: new Date().toISOString(),
    });
    save(db);
    logActivity(data.tenantId, 'PROPERTY_INQUIRE', `Inquired about: ${property.title}`);
    return inquiry;
  }

  function replyInquiry(id, replyMessage, landlordId) {
    const db = load();
    const idx = db.inquiries.findIndex(i => i.id === id);
    if (idx === -1) throw new Error('Inquiry not found');
    const inquiry = db.inquiries[idx];
    db.inquiries[idx] = { ...inquiry, landlordReply: replyMessage, status: 'RESPONDED', repliedAt: new Date().toISOString() };
    // Notify tenant
    const property = db.properties.find(p => p.id === inquiry.propertyId);
    db.notifications.push({
      id: uid(), userId: inquiry.tenantId,
      title: 'Inquiry Answered',
      message: `Landlord replied to your inquiry on "${property?.title || 'your property'}".`,
      isRead: false, createdAt: new Date().toISOString(),
    });
    save(db);
    logActivity(landlordId, 'INQUIRY_REPLY', `Replied to inquiry #${id}`);
    return db.inquiries[idx];
  }

  function deleteInquiry(id) {
    const db = load();
    db.inquiries = db.inquiries.filter(i => i.id !== id);
    save(db);
    return true;
  }

  // ── SAVED PROPERTIES ──
  function getSavedProperties(userId) {
    const db = load();
    const savedIds = db.savedProperties.filter(s => s.userId === userId).map(s => s.propertyId);
    return db.properties.filter(p => savedIds.includes(p.id));
  }

  function isPropertySaved(userId, propertyId) {
    return load().savedProperties.some(s => s.userId === userId && s.propertyId === propertyId);
  }

  function toggleSaveProperty(userId, propertyId) {
    const db = load();
    const idx = db.savedProperties.findIndex(s => s.userId === userId && s.propertyId === propertyId);
    if (idx !== -1) {
      db.savedProperties.splice(idx, 1);
      save(db);
      return false; // unsaved
    } else {
      db.savedProperties.push({ userId, propertyId, createdAt: new Date().toISOString() });
      save(db);
      return true; // saved
    }
  }

  // ── SEARCH HISTORY ──
  function addSearchHistory(userId, queryString, filters) {
    if (!queryString && !filters) return;
    const db = load();
    db.searchHistory.push({ id: uid(), userId: userId || null, queryString: queryString || null, filters: filters || {}, createdAt: new Date().toISOString() });
    if (db.searchHistory.length > 200) db.searchHistory = db.searchHistory.slice(-200);
    save(db);
  }

  function getSearchHistory(userId) {
    return load().searchHistory.filter(s => s.userId === userId).slice(-20).reverse();
  }

  // ── NOTIFICATIONS ──
  function getNotifications(userId) {
    return load().notifications.filter(n => n.userId === userId).sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  function getUnreadCount(userId) {
    return load().notifications.filter(n => n.userId === userId && !n.isRead).length;
  }

  function markNotifRead(id) {
    const db = load();
    const idx = db.notifications.findIndex(n => n.id === id);
    if (idx !== -1) { db.notifications[idx].isRead = true; save(db); }
  }

  function markAllNotifsRead(userId) {
    const db = load();
    db.notifications.forEach(n => { if (n.userId === userId) n.isRead = true; });
    save(db);
  }

  // ── ACTIVITY LOGS ──
  function logActivity(userId, action, details) {
    const db = load();
    db.activityLogs.unshift({ id: uid(), userId: userId || null, action, details: details || '', ip: '127.0.0.1', createdAt: new Date().toISOString() });
    if (db.activityLogs.length > 500) db.activityLogs = db.activityLogs.slice(0, 500);
    save(db);
  }

  function getActivityLogs(limit = 100) {
    return load().activityLogs.slice(0, limit);
  }

  // ── REPORTS ──
  function getReports() { return load().reports.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)); }
  function getReportById(id) { return load().reports.find(r => r.id === id); }

  function generateReport(adminId, name, type, startDate, endDate) {
    const db = load();
    const now = new Date();
    let from = null;
    const to = endDate ? new Date(endDate) : now;

    if (type === 'DAILY') from = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    else if (type === 'WEEKLY') from = new Date(now - 7 * 86400000);
    else if (type === 'MONTHLY') from = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
    else if (type === 'YEARLY') from = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
    else if (type === 'CUSTOM' && startDate) from = new Date(startDate);

    const inRange = (dateStr) => {
      if (!from) return true;
      const d = new Date(dateStr);
      return d >= from && d <= to;
    };

    const users = db.users.filter(u => inRange(u.createdAt));
    const tenants = users.filter(u => u.roleId === 'r3').length;
    const landlords = users.filter(u => u.roleId === 'r2').length;
    const admins = users.filter(u => u.roleId === 'r1').length;
    const listings = db.properties.filter(p => inRange(p.createdAt));
    const available = db.properties.filter(p => p.isAvailable).length;
    const occupied = db.properties.filter(p => !p.isAvailable).length;
    const totalListings = db.properties.length;
    const searches = db.searchHistory.filter(s => inRange(s.createdAt));
    const kwFreq = {};
    searches.forEach(s => { if (s.queryString) kwFreq[s.queryString] = (kwFreq[s.queryString] || 0) + 1; });
    const popularKeywords = Object.entries(kwFreq).sort((a,b) => b[1]-a[1]).slice(0,5).map(e => e[0]);
    const inqs = db.inquiries.filter(i => inRange(i.createdAt));

    const data = {
      registrations: { tenants, landlords, admins, total: users.length },
      listings: { created: listings.length, available, occupied, total: totalListings },
      searches: { total: searches.length, popularKeywords },
      inquiries: { total: inqs.length, pending: inqs.filter(i => i.status === 'PENDING').length, responded: inqs.filter(i => i.status === 'RESPONDED').length },
      occupancyRate: totalListings > 0 ? parseFloat(((occupied / totalListings) * 100).toFixed(1)) : 0,
    };

    const report = { id: uid(), name, type, createdById: adminId, data, createdAt: now.toISOString() };
    db.reports.unshift(report);
    save(db);
    logActivity(adminId, 'REPORT_GENERATE', `Generated ${type} report: ${name}`);
    return report;
  }

  function exportReportCSV(report) {
    const d = report.data;
    let csv = `SEARCHMATE PLATFORM REPORT — ${report.name}\r\nGenerated: ${new Date(report.createdAt).toLocaleString()}\r\nType: ${report.type}\r\n\r\n`;
    csv += `SECTION,METRIC,VALUE\r\n`;
    csv += `Registrations,Total Users,${d.registrations.total}\r\n`;
    csv += `Registrations,Tenants,${d.registrations.tenants}\r\n`;
    csv += `Registrations,Landlords,${d.registrations.landlords}\r\n`;
    csv += `Registrations,Admins,${d.registrations.admins}\r\n`;
    csv += `Listings,Created in Period,${d.listings.created}\r\n`;
    csv += `Listings,Currently Available,${d.listings.available}\r\n`;
    csv += `Listings,Currently Occupied,${d.listings.occupied}\r\n`;
    csv += `Listings,Platform Total,${d.listings.total}\r\n`;
    csv += `Searches,Total Searches,${d.searches.total}\r\n`;
    d.searches.popularKeywords.forEach((kw,i) => { csv += `Searches,Top Keyword #${i+1},"${kw}"\r\n`; });
    csv += `Inquiries,Total,${d.inquiries.total}\r\n`;
    csv += `Inquiries,Pending,${d.inquiries.pending}\r\n`;
    csv += `Inquiries,Responded,${d.inquiries.responded}\r\n`;
    csv += `Analytics,Occupancy Rate (%),${d.occupancyRate}\r\n`;
    return csv;
  }

  // ── HELPERS ──
  function getStats() {
    const db = load();
    const totalProperties = db.properties.length;
    const availableProperties = db.properties.filter(p => p.isAvailable).length;
    return {
      totalUsers: db.users.length,
      totalTenants: db.users.filter(u => u.roleId === 'r3').length,
      totalLandlords: db.users.filter(u => u.roleId === 'r2').length,
      totalProperties,
      availableProperties,
      occupiedProperties: totalProperties - availableProperties,
      totalInquiries: db.inquiries.length,
      pendingInquiries: db.inquiries.filter(i => i.status === 'PENDING').length,
      totalSearches: db.searchHistory.length,
      occupancyRate: totalProperties > 0 ? parseFloat(((totalProperties - availableProperties) / totalProperties * 100).toFixed(1)) : 0,
    };
  }

  // Public API
  return {
    init, uid,
    getRoles, getRoleById, getRoleByName,
    getUsers, getUserById, getUserByEmail, createUser, updateUser, deleteUser,
    getLandlords, getTenants, verifyLandlord,
    getAmenities, getAmenitiesByIds,
    getProperties, getPropertyById, getPropertiesByLandlord, createProperty, updateProperty, deleteProperty, incrementViews,
    getInquiries, getInquiryById, getInquiriesByLandlord, getInquiriesByTenant, createInquiry, replyInquiry, deleteInquiry,
    getSavedProperties, isPropertySaved, toggleSaveProperty,
    addSearchHistory, getSearchHistory,
    getNotifications, getUnreadCount, markNotifRead, markAllNotifsRead,
    logActivity, getActivityLogs,
    getReports, getReportById, generateReport, exportReportCSV,
    getStats,
  };
})();

// Initialize on load
DB.init();
