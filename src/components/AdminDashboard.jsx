import React, { useState } from 'react';
import '../styles/AdminDashboard.css';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AirlineDashboard = () => {
  // ---------- مدیریت مسافران (کاربران عادی) ----------
  const [passengers, setPassengers] = useState([
    { 
      id: 1, 
      name: 'علی رضایی', 
      nationalCode: '1234567890', 
      gender: 'مرد', 
      birthDate: '1985-03-15', 
      phone: '09121111111', 
      email: 'ali@example.com',
      username: 'ali_rezaei',
      password: 'pass123',
      status: 'active',
      registerDate: '2025-01-15',
      bookingsCount: 3,
      totalSpent: 1200000
    },
    { 
      id: 2, 
      name: 'سارا محمدی', 
      nationalCode: '0987654321', 
      gender: 'زن', 
      birthDate: '1990-07-20', 
      phone: '09122222222', 
      email: 'sara@example.com',
      username: 'sara_mohammadi',
      password: 'pass456',
      status: 'active',
      registerDate: '2025-02-20',
      bookingsCount: 2,
      totalSpent: 850000
    },
    { 
      id: 3, 
      name: 'رضا کریمی', 
      nationalCode: '1122334455', 
      gender: 'مرد', 
      birthDate: '1978-11-05', 
      phone: '09123333333', 
      email: 'reza@example.com',
      username: 'reza_karimi',
      password: 'pass789',
      status: 'inactive',
      registerDate: '2025-01-10',
      bookingsCount: 1,
      totalSpent: 450000
    },
    { 
      id: 4, 
      name: 'مریم حسینی', 
      nationalCode: '5566778899', 
      gender: 'زن', 
      birthDate: '1995-09-30', 
      phone: '09124444444', 
      email: 'maryam@example.com',
      username: 'maryam_hosseini',
      password: 'pass111',
      status: 'active',
      registerDate: '2025-03-05',
      bookingsCount: 1,
      totalSpent: 1200000
    },
    { 
      id: 5, 
      name: 'احمد نوری', 
      nationalCode: '6677889900', 
      gender: 'مرد', 
      birthDate: '1982-04-12', 
      phone: '09125555555', 
      email: 'ahmad@example.com',
      username: 'ahmad_nouri',
      password: 'pass222',
      status: 'active',
      registerDate: '2025-02-28',
      bookingsCount: 0,
      totalSpent: 0
    },
  ]);

  
  // ---------- شرکت‌های هواپیمایی (ارائه‌دهندگان) ----------
  const [airlines, setAirlines] = useState([
    { 
      id: 1, 
      name: 'ایران‌ایر', 
      code: 'IR', 
      fleetSize: 40, 
      routes: 120, 
      status: 'active', 
      contactPerson: 'احمد نوری', 
      phone: '021-11111111',
      email: 'info@iranair.com',
      username: 'iranair',
      password: 'airline123',
      registerDate: '2024-10-01',
      totalFlights: 15,
      totalPassengers: 4500,
      revenue: 1250000000
    },
    { 
      id: 2, 
      name: 'ماهان‌ایر', 
      code: 'MH', 
      fleetSize: 35, 
      routes: 95, 
      status: 'active', 
      contactPerson: 'سارا محمدی', 
      phone: '021-22222222',
      email: 'info@mahanair.com',
      username: 'mahan',
      password: 'airline456',
      registerDate: '2024-11-15',
      totalFlights: 10,
      totalPassengers: 3200,
      revenue: 950000000
    },
    { 
      id: 3, 
      name: 'آسمان‌ایر', 
      code: 'AS', 
      fleetSize: 20, 
      routes: 60, 
      status: 'inactive', 
      contactPerson: 'رضا کریمی', 
      phone: '021-33333333',
      email: 'info@aseman.com',
      username: 'aseman',
      password: 'airline789',
      registerDate: '2024-09-20',
      totalFlights: 5,
      totalPassengers: 1200,
      revenue: 350000000
    },
    { 
      id: 4, 
      name: 'کیش‌ایر', 
      code: 'KI', 
      fleetSize: 15, 
      routes: 45, 
      status: 'active', 
      contactPerson: 'محمد رضایی', 
      phone: '021-44444444',
      email: 'info@kishair.com',
      username: 'kishair',
      password: 'airline111',
      registerDate: '2024-12-01',
      totalFlights: 8,
      totalPassengers: 2100,
      revenue: 680000000
    },
  ]);

  // ---------- پروازها ----------
  const [flights, setFlights] = useState([
    { id: 1, airline: 'ایران‌ایر', airlineId: 1, flightNumber: 'IR-720', origin: 'تهران (مهرآباد)', destination: 'مشهد', departure: '2026-06-20 08:30', arrival: '2026-06-20 10:00', price: 450000, duration: '1:30', status: 'active', availableSeats: 120 },
    { id: 2, airline: 'ماهان‌ایر', airlineId: 2, flightNumber: 'MH-315', origin: 'تهران (امام)', destination: 'شیراز', departure: '2026-06-20 14:15', arrival: '2026-06-20 15:45', price: 380000, duration: '1:30', status: 'active', availableSeats: 85 },
    { id: 3, airline: 'آسمان‌ایر', airlineId: 3, flightNumber: 'AS-210', origin: 'مشهد', destination: 'اصفهان', departure: '2026-06-21 09:00', arrival: '2026-06-21 10:30', price: 290000, duration: '1:30', status: 'inactive', availableSeats: 0 },
    { id: 4, airline: 'کیش‌ایر', airlineId: 4, flightNumber: 'KI-150', origin: 'تهران (مهرآباد)', destination: 'کیش', departure: '2026-06-22 16:00', arrival: '2026-06-22 17:30', price: 520000, duration: '1:30', status: 'active', availableSeats: 45 },
    { id: 5, airline: 'ایران‌ایر', airlineId: 1, flightNumber: 'IR-845', origin: 'شیراز', destination: 'تهران (امام)', departure: '2026-06-23 11:45', arrival: '2026-06-23 13:15', price: 410000, duration: '1:30', status: 'active', availableSeats: 95 },
    { id: 6, airline: 'ماهان‌ایر', airlineId: 2, flightNumber: 'MH-430', origin: 'اصفهان', destination: 'مشهد', departure: '2026-06-24 07:20', arrival: '2026-06-24 08:50', price: 350000, duration: '1:30', status: 'active', availableSeats: 60 },
  ]);

  // ---------- رزرو بلیط ----------
  const [bookings, setBookings] = useState([
    { id: 1, passengerName: 'علی رضایی', passengerId: 1, flight: 'IR-720', flightId: 1, date: '2026-06-20', class: 'اقتصادی', seat: '12A', price: 450000, status: 'confirmed', bookingDate: '2026-05-20' },
    { id: 2, passengerName: 'سارا محمدی', passengerId: 2, flight: 'MH-315', flightId: 2, date: '2026-06-20', class: 'بیزینس', seat: '3B', price: 800000, status: 'pending', bookingDate: '2026-05-21' },
    { id: 3, passengerName: 'رضا کریمی', passengerId: 3, flight: 'IR-720', flightId: 1, date: '2026-06-20', class: 'اقتصادی', seat: '14C', price: 450000, status: 'cancelled', bookingDate: '2026-05-19' },
    { id: 4, passengerName: 'مریم حسینی', passengerId: 4, flight: 'KI-150', flightId: 4, date: '2026-06-22', class: 'فرست کلاس', seat: '1A', price: 1200000, status: 'confirmed', bookingDate: '2026-05-22' },
    { id: 5, passengerName: 'علی رضایی', passengerId: 1, flight: 'MH-430', flightId: 6, date: '2026-06-24', class: 'اقتصادی', seat: '8B', price: 350000, status: 'pending', bookingDate: '2026-05-23' },
    { id: 6, passengerName: 'سارا محمدی', passengerId: 2, flight: 'IR-845', flightId: 5, date: '2026-06-23', class: 'بیزینس', seat: '4A', price: 850000, status: 'confirmed', bookingDate: '2026-05-24' },
  ]);

  // ---------- کلاس‌های پروازی ----------
  const [flightClasses] = useState([
    { id: 1, name: 'اقتصادی', multiplier: 1, features: 'خدمات پایه، صندلی استاندارد' },
    { id: 2, name: 'بیزینس', multiplier: 1.8, features: 'صندلی ارگونومیک، غذای ویژه' },
    { id: 3, name: 'فرست کلاس', multiplier: 2.7, features: 'اتاقک اختصاصی، خدمات VIP' },
  ]);

  // وضعیت تب فعال
  const [activeTab, setActiveTab] = useState('passengers');
  
  // وضعیت برای ویرایش
  const [editingPassenger, setEditingPassenger] = useState(null);
  const [editingAirline, setEditingAirline] = useState(null);
  const [editingFlight, setEditingFlight] = useState(null);
  
  // وضعیت برای اضافه کردن
  const [showAddPassengerModal, setShowAddPassengerModal] = useState(false);
  const [showAddAirlineModal, setShowAddAirlineModal] = useState(false);
  const [showAddFlightModal, setShowAddFlightModal] = useState(false);
  const [showUserDetailsModal, setShowUserDetailsModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  
  // فرم‌ها
  const [newPassenger, setNewPassenger] = useState({
    name: '',
    nationalCode: '',
    gender: 'مرد',
    birthDate: '',
    phone: '',
    email: '',
    username: '',
    password: '',
    status: 'active'
  });
  
  const [newAirline, setNewAirline] = useState({
    name: '',
    code: '',
    fleetSize: 0,
    routes: 0,
    contactPerson: '',
    phone: '',
    email: '',
    username: '',
    password: '',
    status: 'active'
  });
  
  const [newFlight, setNewFlight] = useState({
    airlineId: 1,
    flightNumber: '',
    origin: '',
    destination: '',
    departure: '',
    arrival: '',
    price: 0,
    duration: '1:30',
    status: 'active',
    availableSeats: 0
  });

  
  
  // فیلترها
  const [dateFilterStart, setDateFilterStart] = useState('');
  const [dateFilterEnd, setDateFilterEnd] = useState('');
  const [selectedBookings, setSelectedBookings] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

   const navigate = useNavigate();
  const { user, logout, updateUser } = useAuth();
  
  // ---------- State برای تغییر رمز عبور ----------
  const [showChangePassword, setShowChangePassword] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [passwordError, setPasswordError] = useState('');

  // ---------- مدیریت خروج از سیستم ----------
  const handleLogout = () => {
    if (window.confirm('آیا از خروج از سیستم اطمینان دارید؟')) {
      logout();
      navigate('/login');
    }
  };
  // ==================== توابع مدیریت مسافران (کاربران) ====================
  const handleEditPassenger = (passenger) => {
    setEditingPassenger({ ...passenger });
  };

  const handleSavePassenger = () => {
    setPassengers(passengers.map(p => p.id === editingPassenger.id ? editingPassenger : p));
    setEditingPassenger(null);
    alert('اطلاعات مسافر با موفقیت به‌روزرسانی شد.');
  };

  const handleDeletePassenger = (passengerId) => {
    if (window.confirm('آیا از حذف این مسافر اطمینان دارید؟ تمام رزروهای این مسافر نیز حذف خواهد شد.')) {
      setPassengers(passengers.filter(p => p.id !== passengerId));
      setBookings(bookings.filter(b => b.passengerId !== passengerId));
      alert('مسافر با موفقیت حذف شد.');
    }
  };

  // ---------manage changing password---------
 // ---------- مدیریت تغییر رمز عبور ----------
const handleChangePassword = () => {
  setPasswordError('');
  
  // اعتبارسنجی
  if (!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmPassword) {
    setPasswordError('لطفاً تمام فیلدها را پر کنید.');
    return;
  }
  
  if (passwordData.newPassword !== passwordData.confirmPassword) {
    setPasswordError('رمز عبور جدید و تکرار آن مطابقت ندارند.');
    return;
  }
  
  if (passwordData.newPassword.length < 6) {
    setPasswordError('رمز عبور جدید باید حداقل ۶ کاراکتر باشد.');
    return;
  }
  
  // بررسی رمز عبور فعلی - از localStorage می‌خوانیم
  const adminData = JSON.parse(localStorage.getItem('airline_admin'));
  console.log('Current admin data:', adminData);
  console.log('Entered password:', passwordData.currentPassword);
  
  if (!adminData || adminData.password !== passwordData.currentPassword) {
    setPasswordError('رمز عبور فعلی اشتباه است.');
    return;
  }
  
  // به‌روزرسانی رمز عبور
  updateUser({ password: passwordData.newPassword });
  
  alert('رمز عبور با موفقیت تغییر یافت.');
  setShowChangePassword(false);
  setPasswordData({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
};

  const handleTogglePassengerStatus = (passengerId) => {
    setPassengers(passengers.map(p => 
      p.id === passengerId 
        ? { ...p, status: p.status === 'active' ? 'inactive' : 'active' } 
        : p
    ));
  };
  
  const handleChangePassengerRole = (passengerId, newRole) => {
    // در سیستم ما، مسافران فقط نقش 'passenger' دارند
    // اما برای مدیریت بهتر، می‌توانیم به شرکت هواپیمایی تبدیل کنیم
    if (newRole === 'airline') {
      const passenger = passengers.find(p => p.id === passengerId);
      if (passenger) {
        // تبدیل مسافر به شرکت هواپیمایی
        const newAirline = {
          id: Math.max(...airlines.map(a => a.id), 0) + 1,
          name: passenger.name,
          code: passenger.username.substring(0, 2).toUpperCase(),
          fleetSize: 0,
          routes: 0,
          status: 'active',
          contactPerson: passenger.name,
          phone: passenger.phone,
          email: passenger.email,
          username: passenger.username,
          password: passenger.password || 'default123',
          registerDate: new Date().toISOString().slice(0, 10),
          totalFlights: 0,
          totalPassengers: 0,
          revenue: 0
        };
        setAirlines([...airlines, newAirline]);
        // حذف از مسافران
        setPassengers(passengers.filter(p => p.id !== passengerId));
        alert(`${passenger.name} با موفقیت به شرکت‌های هواپیمایی اضافه شد.`);
      }
    }
  };

  const handleViewPassengerDetails = (passenger) => {
    setSelectedUser(passenger);
    setShowUserDetailsModal(true);
  };

  // ==================== توابع مدیریت شرکت‌های هواپیمایی (ارائه‌دهندگان) ====================
  const handleEditAirline = (airline) => {
    setEditingAirline({ ...airline });
  };

  const handleSaveAirline = () => {
    setAirlines(airlines.map(a => a.id === editingAirline.id ? editingAirline : a));
    setEditingAirline(null);
    alert('اطلاعات شرکت هواپیمایی با موفقیت به‌روزرسانی شد.');
  };

  const handleDeleteAirline = (airlineId) => {
    if (window.confirm('آیا از حذف این شرکت هواپیمایی اطمینان دارید؟')) {
      setAirlines(airlines.filter(a => a.id !== airlineId));
      setFlights(flights.map(f => f.airlineId === airlineId ? { ...f, status: 'inactive' } : f));
      alert('شرکت هواپیمایی با موفقیت حذف شد.');
    }
  };

  const handleToggleAirlineStatus = (airlineId) => {
    setAirlines(airlines.map(a => 
      a.id === airlineId 
        ? { ...a, status: a.status === 'active' ? 'inactive' : 'active' } 
        : a
    ));
  };

  const handleViewAirlineDetails = (airline) => {
    setSelectedUser(airline);
    setShowUserDetailsModal(true);
  };

  // ==================== توابع مدیریت پروازها ====================
  const handleEditFlight = (flight) => {
    setEditingFlight({ ...flight });
  };

  const handleSaveFlight = () => {
    setFlights(flights.map(f => f.id === editingFlight.id ? editingFlight : f));
    setEditingFlight(null);
    alert('اطلاعات پرواز با موفقیت به‌روزرسانی شد.');
  };

  const handleDeleteFlight = (flightId) => {
    if (window.confirm('آیا از حذف این پرواز اطمینان دارید؟')) {
      setFlights(flights.filter(f => f.id !== flightId));
      setBookings(bookings.filter(b => b.flightId !== flightId));
      alert('پرواز با موفقیت حذف شد.');
    }
  };

  const handleToggleFlightStatus = (flightId) => {
    setFlights(flights.map(f => 
      f.id === flightId 
        ? { ...f, status: f.status === 'active' ? 'inactive' : 'active' } 
        : f
    ));
  };

  // ==================== توابع مدیریت رزروها ====================
  const handleForceCancel = (bookingId) => {
    if (window.confirm('آیا از لغو اجباری این بلیط اطمینان دارید؟')) {
      setBookings(bookings.map(b => b.id === bookingId ? { ...b, status: 'cancelled' } : b));
      alert('بلیط با موفقیت لغو شد.');
    }
  };

  const handleForceApprove = (bookingId) => {
    if (window.confirm('آیا از تایید اجباری این بلیط اطمینان دارید؟')) {
      setBookings(bookings.map(b => b.id === bookingId ? { ...b, status: 'confirmed' } : b));
      alert('بلیط با موفقیت تایید شد.');
    }
  };

  const handleBulkStatusChange = (status) => {
    const statusText = status === 'confirmed' ? 'تایید شده' : 'کنسل شده';
    if (window.confirm(`آیا از تغییر وضعیت ${selectedBookings.length} بلیط به "${statusText}" اطمینان دارید؟`)) {
      setBookings(bookings.map(b => 
        selectedBookings.includes(b.id) ? { ...b, status } : b
      ));
      setSelectedBookings([]);
      alert(`${selectedBookings.length} بلیط با موفقیت ${statusText} شدند.`);
    }
  };

  // ==================== آمار و گزارش‌ها ====================
  const totalPassengers = passengers.length;
  const activePassengers = passengers.filter(p => p.status === 'active').length;
  const totalAirlines = airlines.length;
  const activeAirlines = airlines.filter(a => a.status === 'active').length;
  const totalFlights = flights.length;
  const activeFlights = flights.filter(f => f.status === 'active').length;
  const totalBookings = bookings.length;
  const pendingBookings = bookings.filter(b => b.status === 'pending').length;
  const confirmedBookings = bookings.filter(b => b.status === 'confirmed').length;
  const cancelledBookings = bookings.filter(b => b.status === 'cancelled').length;
  
  const totalRevenue = bookings
    .filter(b => b.status === 'confirmed')
    .reduce((sum, b) => sum + b.price, 0)
    .toLocaleString();

  // فیلتر کردن بر اساس تاریخ و جستجو
  const getFilteredBookings = () => {
    let filtered = [...bookings];
    
    if (dateFilterStart || dateFilterEnd) {
      filtered = filtered.filter(b => {
        const bookingDate = new Date(b.date);
        const start = dateFilterStart ? new Date(dateFilterStart) : new Date('1970-01-01');
        const end = dateFilterEnd ? new Date(dateFilterEnd) : new Date('2100-01-01');
        return bookingDate >= start && bookingDate <= end;
      });
    }
    
    if (searchTerm) {
      filtered = filtered.filter(b => 
        b.passengerName.includes(searchTerm) || 
        b.flight.includes(searchTerm)
      );
    }
    
    return filtered;
  };

  return (
    <div className="airline-dashboard">
      <aside className="sidebar">
        <div className="logo">
          <h2>✈️ پنل مدیریت پرواز</h2>
        </div>
        <nav>
          <button className={activeTab === 'passengers' ? 'active' : ''} onClick={() => { setActiveTab('passengers'); setSearchTerm(''); }}>
            👤 مدیریت مسافران
            <small>ثبت، ویرایش، حذف، تغییر نقش</small>
          </button>
          <button className={activeTab === 'airlines' ? 'active' : ''} onClick={() => { setActiveTab('airlines'); setSearchTerm(''); }}>
            🏢 شرکت‌های هواپیمایی
            <small>مدیریت ارائه‌دهندگان</small>
          </button>
          <button className={activeTab === 'flights' ? 'active' : ''} onClick={() => { setActiveTab('flights'); setSearchTerm(''); }}>
            ✈️ مدیریت پروازها
            <small>ایجاد و ویرایش پرواز</small>
          </button>
          <button className={activeTab === 'bookings' ? 'active' : ''} onClick={() => { setActiveTab('bookings'); setSearchTerm(''); }}>
            🎫 مدیریت رزرو بلیط
            <small>تایید/لغو اجباری</small>
          </button>
          <button className={activeTab === 'reports' ? 'active' : ''} onClick={() => setActiveTab('reports')}>
            📊 گزارش‌ها و آمار
            <small>تحلیل فروش بلیط</small>
          </button>
          <button className={activeTab === 'dashboard' ? 'active' : ''} onClick={() => setActiveTab('dashboard')}>
            📈 داشبورد مدیریتی
            <small>نمایش تصویری</small>
          </button>

          <button 
            className="settings-btn"
            onClick={() => setShowChangePassword(true)}
          >
            🔑 تغییر رمز عبور
            <small>تنظیمات امنیتی</small>
          </button>
          
          <button 
            className="logout-btn"
            onClick={handleLogout}
          >
            🚪 خروج از سیستم
            <small>بازگشت به صفحه ورود</small>
          </button>
        </nav>
        
      </aside>

      <main className="main-content">
        {/* ===== بخش تغییر رمز عبور ===== */}
        {showChangePassword && (
          <div className="modal-overlay" onClick={() => setShowChangePassword(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h4>🔑 تغییر رمز عبور</h4>
              <div className="modal-form">
                {passwordError && (
                  <div className="error-message">{passwordError}</div>
                )}
                
                <label>رمز عبور فعلی</label>
                <input 
                  type="password" 
                  value={passwordData.currentPassword}
                  onChange={(e) => setPasswordData({...passwordData, currentPassword: e.target.value})}
                  placeholder="رمز عبور فعلی را وارد کنید"
                />
                
                <label>رمز عبور جدید</label>
                <input 
                  type="password" 
                  value={passwordData.newPassword}
                  onChange={(e) => setPasswordData({...passwordData, newPassword: e.target.value})}
                  placeholder="رمز عبور جدید (حداقل ۶ کاراکتر)"
                />
                
                <label>تکرار رمز عبور جدید</label>
                <input 
                  type="password" 
                  value={passwordData.confirmPassword}
                  onChange={(e) => setPasswordData({...passwordData, confirmPassword: e.target.value})}
                  placeholder="رمز عبور جدید را مجدداً وارد کنید"
                />
                
                <div className="modal-buttons">
                  <button className="save-btn" onClick={handleChangePassword}>
                    💾 تغییر رمز
                  </button>
                  <button className="cancel-btn-modal" onClick={() => {
                    setShowChangePassword(false);
                    setPasswordData({ currentPassword: '', newPassword: '', confirmPassword: '' });
                    setPasswordError('');
                  }}>
                    ❌ انصراف
                  </button>
                </div>
              </div>
            </div>
          </div>
        )} 

        {/* ==================== جستجو و دکمه اضافه کردن ==================== */}
        {(activeTab === 'passengers' || activeTab === 'airlines' || activeTab === 'flights') && (
          <div className="search-add-section">
            <div className="search-box">
              <span className="search-icon">🔍</span>
              <input 
                type="text" 
                placeholder={`جستجو در ${activeTab === 'passengers' ? 'مسافران' : activeTab === 'airlines' ? 'شرکت‌های هواپیمایی' : 'پروازها'}...`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button className="clear-search" onClick={() => setSearchTerm('')}>✖</button>
              )}
            </div>
            
            <button 
              className="add-button"
              onClick={() => {
                if (activeTab === 'passengers') setShowAddPassengerModal(true);
                else if (activeTab === 'airlines') setShowAddAirlineModal(true);
                else if (activeTab === 'flights') setShowAddFlightModal(true);
              }}
            >
              ➕ افزودن {activeTab === 'passengers' ? 'مسافر جدید' : activeTab === 'airlines' ? 'شرکت هواپیمایی جدید' : 'پرواز جدید'}
            </button>
          </div>
        )}

        {/* ==================== تب مسافران (کاربران) ==================== */}
        {activeTab === 'passengers' && (
          <div className="tab-content">
            <div className="tab-header">
              <h3>👤 مدیریت مسافران</h3>
              <div className="stats-badge">تعداد کل: {totalPassengers} | فعال: {activePassengers}</div>
            </div>
            
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>شناسه</th>
                    <th>نام و نام خانوادگی</th>
                    <th>کد ملی</th>
                    <th>جنسیت</th>
                    <th>تلفن</th>
                    <th>ایمیل</th>
                    <th>تعداد رزرو</th>
                    <th>نقش</th>
                    <th>وضعیت</th>
                    <th>عملیات</th>
                  </tr>
                </thead>
                <tbody>
                  {passengers.filter(p => 
                    searchTerm ? 
                    p.name.includes(searchTerm) || p.nationalCode.includes(searchTerm) || p.phone.includes(searchTerm) || p.email.includes(searchTerm)
                    : true
                  ).map(passenger => (
                    <tr key={passenger.id} className={passenger.status === 'inactive' ? 'inactive-row' : ''}>
                      <td>{passenger.id}</td>
                      <td><strong>{passenger.name}</strong></td>
                      <td>{passenger.nationalCode}</td>
                      <td>{passenger.gender}</td>
                      <td>{passenger.phone}</td>
                      <td>{passenger.email}</td>
                      <td>{passenger.bookingsCount || 0}</td>
                      <td>
                        <select 
                          className="role-select"
                          value="passenger"
                          onChange={(e) => handleChangePassengerRole(passenger.id, e.target.value)}
                        >
                          <option value="passenger">👤 مسافر</option>
                          <option value="airline">🏢 شرکت هواپیمایی</option>
                        </select>
                      </td>
                      <td>
                        <button 
                          className={`status-badge ${passenger.status}`}
                          onClick={() => handleTogglePassengerStatus(passenger.id)}
                        >
                          {passenger.status === 'active' ? 'فعال' : 'غیرفعال'}
                        </button>
                      </td>
                      <td className="actions">
                        <button className="view-btn" onClick={() => handleViewPassengerDetails(passenger)}>👁️</button>
                        <button className="edit-btn" onClick={() => handleEditPassenger(passenger)}>✏️</button>
                        <button className="delete-btn" onClick={() => handleDeletePassenger(passenger.id)}>🗑️</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {passengers.filter(p => searchTerm ? p.name.includes(searchTerm) : true).length === 0 && (
                <div className="empty-state">📭 مسافری یافت نشد.</div>
              )}
            </div>
          </div>
        )}

        {/* ==================== تب شرکت‌های هواپیمایی (ارائه‌دهندگان) ==================== */}
        {activeTab === 'airlines' && (
          <div className="tab-content">
            <div className="tab-header">
              <h3>🏢 شرکت‌های هواپیمایی</h3>
              <div className="stats-badge">تعداد: {totalAirlines} | فعال: {activeAirlines}</div>
            </div>
            
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>شناسه</th>
                    <th>نام شرکت</th>
                    <th>کد</th>
                    <th>تعداد هواپیما</th>
                    <th>مسیرهای فعال</th>
                    <th>شخص تماس</th>
                    <th>تلفن</th>
                    <th>ایمیل</th>
                    <th>تعداد پرواز</th>
                    <th>وضعیت</th>
                    <th>عملیات</th>
                  </tr>
                </thead>
                <tbody>
                  {airlines.filter(a => 
                    searchTerm ? 
                    a.name.includes(searchTerm) || a.code.includes(searchTerm) || a.contactPerson.includes(searchTerm)
                    : true
                  ).map(airline => (
                    <tr key={airline.id}>
                      <td>{airline.id}</td>
                      <td><strong>{airline.name}</strong></td>
                      <td>{airline.code}</td>
                      <td>{airline.fleetSize}</td>
                      <td>{airline.routes}</td>
                      <td>{airline.contactPerson}</td>
                      <td>{airline.phone}</td>
                      <td>{airline.email}</td>
                      <td>{airline.totalFlights || 0}</td>
                      <td>
                        <button 
                          className={`status-badge ${airline.status}`}
                          onClick={() => handleToggleAirlineStatus(airline.id)}
                        >
                          {airline.status === 'active' ? 'فعال' : 'غیرفعال'}
                        </button>
                      </td>
                      <td className="actions">
                        <button className="view-btn" onClick={() => handleViewAirlineDetails(airline)}>👁️</button>
                        <button className="edit-btn" onClick={() => handleEditAirline(airline)}>✏️</button>
                        <button className="delete-btn" onClick={() => handleDeleteAirline(airline.id)}>🗑️</button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {airlines.filter(a => searchTerm ? a.name.includes(searchTerm) : true).length === 0 && (
                <div className="empty-state">📭 شرکت هواپیمایی یافت نشد.</div>
              )}
            </div>
          </div>
        )}

        {/* ==================== تب پروازها ==================== */}
        {activeTab === 'flights' && (
          <div className="tab-content">
            <div className="tab-header">
              <h3>✈️ مدیریت پروازها</h3>
              <div className="stats-badge">تعداد کل پروازها: {totalFlights} | فعال: {activeFlights}</div>
            </div>
            
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>شناسه</th>
                    <th>شرکت هواپیمایی</th>
                    <th>شماره پرواز</th>
                    <th>مبدأ</th>
                    <th>مقصد</th>
                    <th>تاریخ و زمان حرکت</th>
                    <th>تاریخ و زمان رسیدن</th>
                    <th>قیمت پایه (تومان)</th>
                    <th>صندلی‌های موجود</th>
                    <th>وضعیت</th>
                    <th>عملیات</th>
                  </tr>
                </thead>
                <tbody>
                  {flights.filter(f => 
                    searchTerm ? 
                    f.flightNumber.includes(searchTerm) || f.origin.includes(searchTerm) || f.destination.includes(searchTerm) || f.airline.includes(searchTerm)
                    : true
                  ).map(flight => {
                    const airline = airlines.find(a => a.id === flight.airlineId);
                    return (
                      <tr key={flight.id}>
                        <td>{flight.id}</td>
                        <td>{airline?.name || flight.airline}</td>
                        <td><strong>{flight.flightNumber}</strong></td>
                        <td>{flight.origin}</td>
                        <td>{flight.destination}</td>
                        <td>{flight.departure}</td>
                        <td>{flight.arrival}</td>
                        <td>{flight.price.toLocaleString()}</td>
                        <td>{flight.availableSeats || 0}</td>
                        <td>
                          <button 
                            className={`status-badge ${flight.status}`}
                            onClick={() => handleToggleFlightStatus(flight.id)}
                          >
                            {flight.status === 'active' ? 'فعال' : 'غیرفعال'}
                          </button>
                        </td>
                        <td className="actions">
                          <button className="edit-btn" onClick={() => handleEditFlight(flight)}>✏️</button>
                          <button className="delete-btn" onClick={() => handleDeleteFlight(flight.id)}>🗑️</button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              {flights.filter(f => searchTerm ? f.flightNumber.includes(searchTerm) : true).length === 0 && (
                <div className="empty-state">📭 پروازی یافت نشد.</div>
              )}
            </div>
          </div>
        )}

        {/* ==================== تب رزرو بلیط ==================== */}
        {activeTab === 'bookings' && (
  <div className="tab-content">
    <div className="tab-header">
      <h3>🎫 مدیریت رزرو بلیط</h3>
      <div className="stats-badge">
        <span>⏳ در انتظار: {pendingBookings}</span>
        <span>✅ تایید شده: {confirmedBookings}</span>
        <span>❌ کنسل شده: {cancelledBookings}</span>
      </div>
    </div>

    {/* ==================== بخش جستجوی پیشرفته (یک ردیفی) ==================== */}
    <div className="booking-search-section">
      <div className="search-row">
        {/* جستجوی متن */}
        <div className="search-input-group">
          <span className="search-icon">🔍</span>
          <input 
            type="text" 
            placeholder="جستجو بر اساس نام مسافر یا شماره پرواز..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button className="clear-search-btn" onClick={() => setSearchTerm('')}>✖</button>
          )}
        </div>

        {/* فیلتر تاریخ از */}
        <div className="date-input-group">
          <label>📅 از تاریخ</label>
          <input 
            type="date" 
            value={dateFilterStart} 
            onChange={(e) => setDateFilterStart(e.target.value)}
          />
        </div>

        {/* فیلتر تاریخ تا */}
        <div className="date-input-group">
          <label>📅 تا تاریخ</label>
          <input 
            type="date" 
            value={dateFilterEnd} 
            onChange={(e) => setDateFilterEnd(e.target.value)}
          />
        </div>

        {/* دکمه‌های عملیات */}
        <div className="search-actions">
          <button className="clear-filters-btn" onClick={() => { setDateFilterStart(''); setDateFilterEnd(''); setSearchTerm(''); }}>
            🔄 پاک کردن فیلترها
          </button>
        </div>
      </div>

      {/* نمایش تعداد نتایج */}
      <div className="search-results-info">
        <span>
          <strong>{getFilteredBookings().length}</strong> رزرو پیدا شد
        </span>
        {selectedBookings.length > 0 && (
          <span className="selected-count">
            <strong>{selectedBookings.length}</strong> مورد انتخاب شده
          </span>
        )}
      </div>
    </div>

    {/* عملیات گروهی */}
    {selectedBookings.length > 0 && (
      <div className="bulk-actions">
        <span>🎯 {selectedBookings.length} بلیط انتخاب شده</span>
        <button className="bulk-approve-btn" onClick={() => handleBulkStatusChange('confirmed')}>
          ✅ تایید گروهی
        </button>
        <button className="bulk-cancel-btn" onClick={() => handleBulkStatusChange('cancelled')}>
          ❌ کنسل گروهی
        </button>
        <button className="bulk-clear-btn" onClick={() => setSelectedBookings([])}>
          ✖ لغو انتخاب
        </button>
      </div>
    )}

            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>
                      <input 
                        type="checkbox" 
                        checked={selectedBookings.length === getFilteredBookings().length && getFilteredBookings().length > 0}
                        onChange={() => {
                          const filtered = getFilteredBookings();
                          if (selectedBookings.length === filtered.length) {
                            setSelectedBookings([]);
                          } else {
                            setSelectedBookings(filtered.map(b => b.id));
                          }
                        }}
                      />
                    </th>
                    <th>شناسه</th>
                    <th>مسافر</th>
                    <th>پرواز</th>
                    <th>تاریخ پرواز</th>
                    <th>کلاس</th>
                    <th>صندلی</th>
                    <th>قیمت (تومان)</th>
                    <th>وضعیت</th>
                    <th>عملیات فوری</th>
                  </tr>
                </thead>
                <tbody>
                  {getFilteredBookings().map(booking => (
                    <tr key={booking.id} className={`status-${booking.status}`}>
                      <td>
                        <input 
                          type="checkbox" 
                          checked={selectedBookings.includes(booking.id)}
                          onChange={() => {
                            setSelectedBookings(prev => 
                              prev.includes(booking.id) ? prev.filter(id => id !== booking.id) : [...prev, booking.id]
                            );
                          }}
                        />
                      </td>
                      <td>{booking.id}</td>
                      <td><strong>{booking.passengerName}</strong></td>
                      <td>{booking.flight}</td>
                      <td>{booking.date}</td>
                      <td>{booking.class}</td>
                      <td>{booking.seat}</td>
                      <td>{booking.price.toLocaleString()}</td>
                      <td>
                        <span className={`res-status ${booking.status}`}>
                          {booking.status === 'pending' ? '⏳ در انتظار' : booking.status === 'confirmed' ? '✅ تایید شده' : '❌ کنسل شده'}
                        </span>
                      </td>
                      <td className="force-actions">
                        {booking.status !== 'cancelled' && (
                          <button className="force-cancel-btn" onClick={() => handleForceCancel(booking.id)}>
                            ⚡ لغو
                          </button>
                        )}
                        {booking.status !== 'confirmed' && (
                          <button className="force-approve-btn" onClick={() => handleForceApprove(booking.id)}>
                            ⚡ تایید
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {getFilteredBookings().length === 0 && (
                <div className="empty-state">📭 هیچ رزروی یافت نشد.</div>
              )}
            </div>
          </div>
        )}

        {/* ==================== تب گزارش‌ها و آمار ==================== */}
        {activeTab === 'reports' && (
          <div className="tab-content">
            <div className="tab-header">
              <h3>📊 گزارش‌ها و آمار جامع</h3>
            </div>

            <div className="stats-grid">
              <div className="stat-card blue">
                <div className="stat-icon">👤</div>
                <div className="stat-info">
                  <h4>کل مسافران</h4>
                  <p className="stat-number">{totalPassengers}</p>
                  <small>{activePassengers} مسافر فعال</small>
                </div>
              </div>

              <div className="stat-card green">
                <div className="stat-icon">🏢</div>
                <div className="stat-info">
                  <h4>شرکت‌های هواپیمایی</h4>
                  <p className="stat-number">{totalAirlines}</p>
                  <small>{activeAirlines} شرکت فعال</small>
                </div>
              </div>

              <div className="stat-card purple">
                <div className="stat-icon">✈️</div>
                <div className="stat-info">
                  <h4>پروازها</h4>
                  <p className="stat-number">{totalFlights}</p>
                  <small>{activeFlights} پرواز فعال</small>
                </div>
              </div>

              <div className="stat-card orange">
                <div className="stat-icon">🎫</div>
                <div className="stat-info">
                  <h4>کل بلیط‌های فروخته‌شده</h4>
                  <p className="stat-number">{totalBookings}</p>
                </div>
              </div>

              <div className="stat-card yellow">
                <div className="stat-icon">⏳</div>
                <div className="stat-info">
                  <h4>در انتظار تایید</h4>
                  <p className="stat-number">{pendingBookings}</p>
                </div>
              </div>

              <div className="stat-card teal">
                <div className="stat-icon">💰</div>
                <div className="stat-info">
                  <h4>درآمد کل</h4>
                  <p className="stat-number">{totalRevenue} تومان</p>
                  <small>از بلیط‌های تایید شده</small>
                </div>
              </div>
            </div>

            {/* جزئیات بیشتر */}
            <div className="report-details">
              <h4>🔍 جزئیات بیشتر</h4>
              <div className="details-grid">
                <div className="detail-item">
                  <span>میانگین مبلغ هر بلیط:</span>
                  <strong>{confirmedBookings > 0 ? (parseInt(totalRevenue.replace(/,/g, '')) / confirmedBookings).toLocaleString() : 0} تومان</strong>
                </div>
                <div className="detail-item">
                  <span>نرخ تایید رزروها:</span>
                  <strong>{totalBookings > 0 ? Math.round((confirmedBookings / totalBookings) * 100) : 0}%</strong>
                </div>
                <div className="detail-item">
                  <span>تعداد کل مسافران ثبت‌نام شده:</span>
                  <strong>{totalPassengers} نفر</strong>
                </div>
                <div className="detail-item">
                  <span>تعداد کل شرکت‌های هواپیمایی:</span>
                  <strong>{totalAirlines} شرکت</strong>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== تب داشبورد گرافیکی ==================== */}
        {activeTab === 'dashboard' && (
          <div className="tab-content">
            <div className="tab-header">
              <h3>📈 داشبورد مدیریتی پرواز</h3>
            </div>

            <div className="stats-grid">
              <div className="stat-card blue">
                <div className="stat-icon">👤</div>
                <div className="stat-info">
                  <h4>مسافران</h4>
                  <p className="stat-number">{totalPassengers}</p>
                  <small>تعداد کل کاربران</small>
                </div>
              </div>
              <div className="stat-card green">
                <div className="stat-icon">🏢</div>
                <div className="stat-info">
                  <h4>شرکت‌ها</h4>
                  <p className="stat-number">{totalAirlines}</p>
                  <small>ارائه‌دهندگان خدمات</small>
                </div>
              </div>
              <div className="stat-card purple">
                <div className="stat-icon">✈️</div>
                <div className="stat-info">
                  <h4>پروازهای فعال</h4>
                  <p className="stat-number">{activeFlights}</p>
                  <small>از {totalFlights} پرواز</small>
                </div>
              </div>
              <div className="stat-card teal">
                <div className="stat-icon">💰</div>
                <div className="stat-info">
                  <h4>درآمد کل</h4>
                  <p className="stat-number">{totalRevenue} تومان</p>
                  <small>از بلیط‌های تایید شده</small>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== مودال نمایش جزئیات کاربر ==================== */}
        {showUserDetailsModal && selectedUser && (
          <div className="modal-overlay" onClick={() => setShowUserDetailsModal(false)}>
            <div className="modal-content large" onClick={(e) => e.stopPropagation()}>
              <h4>👤 جزئیات {selectedUser.role === 'airline' ? 'شرکت هواپیمایی' : 'مسافر'}</h4>
              <div className="user-details">
                <div className="detail-row">
                  <span className="detail-label">نام:</span>
                  <span className="detail-value">{selectedUser.name}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">نام کاربری:</span>
                  <span className="detail-value">{selectedUser.username || 'ندارد'}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">ایمیل:</span>
                  <span className="detail-value">{selectedUser.email}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">تلفن:</span>
                  <span className="detail-value">{selectedUser.phone}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">وضعیت:</span>
                  <span className={`status-badge ${selectedUser.status}`}>
                    {selectedUser.status === 'active' ? 'فعال' : 'غیرفعال'}
                  </span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">تاریخ ثبت‌نام:</span>
                  <span className="detail-value">{selectedUser.registerDate || 'نامشخص'}</span>
                </div>
                {selectedUser.role === 'airline' && (
                  <>
                    <div className="detail-row">
                      <span className="detail-label">کد شرکت:</span>
                      <span className="detail-value">{selectedUser.code}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">تعداد هواپیما:</span>
                      <span className="detail-value">{selectedUser.fleetSize}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">مسیرهای فعال:</span>
                      <span className="detail-value">{selectedUser.routes}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">تعداد کل پروازها:</span>
                      <span className="detail-value">{selectedUser.totalFlights || 0}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">درآمد کل:</span>
                      <span className="detail-value">{selectedUser.revenue?.toLocaleString() || 0} تومان</span>
                    </div>
                  </>
                )}
                {selectedUser.role === 'passenger' && (
                  <>
                    <div className="detail-row">
                      <span className="detail-label">کد ملی:</span>
                      <span className="detail-value">{selectedUser.nationalCode}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">جنسیت:</span>
                      <span className="detail-value">{selectedUser.gender}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">تاریخ تولد:</span>
                      <span className="detail-value">{selectedUser.birthDate}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">تعداد رزروها:</span>
                      <span className="detail-value">{selectedUser.bookingsCount || 0}</span>
                    </div>
                    <div className="detail-row">
                      <span className="detail-label">مجموع هزینه:</span>
                      <span className="detail-value">{selectedUser.totalSpent?.toLocaleString() || 0} تومان</span>
                    </div>
                  </>
                )}
              </div>
              <div className="modal-buttons">
                <button className="cancel-btn-modal" onClick={() => setShowUserDetailsModal(false)}>❌ بستن</button>
              </div>
            </div>
          </div>
        )}

        {/* ==================== مودال‌های ویرایش ==================== */}
        {/* مودال ویرایش مسافر */}
        {editingPassenger && (
          <div className="modal-overlay" onClick={() => setEditingPassenger(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h4>✏️ ویرایش مسافر</h4>
              <div className="modal-form">
                <label>نام کامل</label>
                <input type="text" value={editingPassenger.name} onChange={(e) => setEditingPassenger({...editingPassenger, name: e.target.value})} />
                <label>کد ملی</label>
                <input type="text" value={editingPassenger.nationalCode} onChange={(e) => setEditingPassenger({...editingPassenger, nationalCode: e.target.value})} />
                <label>جنسیت</label>
                <select value={editingPassenger.gender} onChange={(e) => setEditingPassenger({...editingPassenger, gender: e.target.value})}>
                  <option value="مرد">مرد</option>
                  <option value="زن">زن</option>
                </select>
                <label>تاریخ تولد</label>
                <input type="date" value={editingPassenger.birthDate} onChange={(e) => setEditingPassenger({...editingPassenger, birthDate: e.target.value})} />
                <label>تلفن</label>
                <input type="text" value={editingPassenger.phone} onChange={(e) => setEditingPassenger({...editingPassenger, phone: e.target.value})} />
                <label>ایمیل</label>
                <input type="email" value={editingPassenger.email} onChange={(e) => setEditingPassenger({...editingPassenger, email: e.target.value})} />
                <div className="modal-buttons">
                  <button className="save-btn" onClick={handleSavePassenger}>💾 ذخیره</button>
                  <button className="cancel-btn-modal" onClick={() => setEditingPassenger(null)}>❌ انصراف</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* مودال ویرایش شرکت هواپیمایی */}
        {editingAirline && (
          <div className="modal-overlay" onClick={() => setEditingAirline(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h4>✏️ ویرایش شرکت هواپیمایی</h4>
              <div className="modal-form">
                <label>نام شرکت</label>
                <input type="text" value={editingAirline.name} onChange={(e) => setEditingAirline({...editingAirline, name: e.target.value})} />
                <label>کد شرکت</label>
                <input type="text" value={editingAirline.code} onChange={(e) => setEditingAirline({...editingAirline, code: e.target.value})} />
                <label>تعداد هواپیما</label>
                <input type="number" value={editingAirline.fleetSize} onChange={(e) => setEditingAirline({...editingAirline, fleetSize: parseInt(e.target.value)})} />
                <label>مسیرهای فعال</label>
                <input type="number" value={editingAirline.routes} onChange={(e) => setEditingAirline({...editingAirline, routes: parseInt(e.target.value)})} />
                <label>شخص تماس</label>
                <input type="text" value={editingAirline.contactPerson} onChange={(e) => setEditingAirline({...editingAirline, contactPerson: e.target.value})} />
                <label>تلفن</label>
                <input type="text" value={editingAirline.phone} onChange={(e) => setEditingAirline({...editingAirline, phone: e.target.value})} />
                <label>ایمیل</label>
                <input type="email" value={editingAirline.email} onChange={(e) => setEditingAirline({...editingAirline, email: e.target.value})} />
                <div className="modal-buttons">
                  <button className="save-btn" onClick={handleSaveAirline}>💾 ذخیره</button>
                  <button className="cancel-btn-modal" onClick={() => setEditingAirline(null)}>❌ انصراف</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* مودال ویرایش پرواز */}
        {editingFlight && (
          <div className="modal-overlay" onClick={() => setEditingFlight(null)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h4>✏️ ویرایش پرواز</h4>
              <div className="modal-form">
                <label>شرکت هواپیمایی</label>
                <select value={editingFlight.airlineId} onChange={(e) => {
                  const airline = airlines.find(a => a.id === parseInt(e.target.value));
                  setEditingFlight({...editingFlight, airlineId: parseInt(e.target.value), airline: airline?.name || ''});
                }}>
                  {airlines.map(a => (
                    <option key={a.id} value={a.id}>{a.name}</option>
                  ))}
                </select>
                <label>شماره پرواز</label>
                <input type="text" value={editingFlight.flightNumber} onChange={(e) => setEditingFlight({...editingFlight, flightNumber: e.target.value})} />
                <label>مبدأ</label>
                <input type="text" value={editingFlight.origin} onChange={(e) => setEditingFlight({...editingFlight, origin: e.target.value})} />
                <label>مقصد</label>
                <input type="text" value={editingFlight.destination} onChange={(e) => setEditingFlight({...editingFlight, destination: e.target.value})} />
                <label>تاریخ و زمان حرکت</label>
                <input type="datetime-local" value={editingFlight.departure} onChange={(e) => setEditingFlight({...editingFlight, departure: e.target.value})} />
                <label>تاریخ و زمان رسیدن</label>
                <input type="datetime-local" value={editingFlight.arrival} onChange={(e) => setEditingFlight({...editingFlight, arrival: e.target.value})} />
                <label>قیمت پایه (تومان)</label>
                <input type="number" value={editingFlight.price} onChange={(e) => setEditingFlight({...editingFlight, price: parseInt(e.target.value)})} />
                <label>صندلی‌های موجود</label>
                <input type="number" value={editingFlight.availableSeats} onChange={(e) => setEditingFlight({...editingFlight, availableSeats: parseInt(e.target.value)})} />
                <div className="modal-buttons">
                  <button className="save-btn" onClick={handleSaveFlight}>💾 ذخیره</button>
                  <button className="cancel-btn-modal" onClick={() => setEditingFlight(null)}>❌ انصراف</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ==================== مودال‌های افزودن ==================== */}
        {/* مودال افزودن مسافر */}
        {showAddPassengerModal && (
          <div className="modal-overlay" onClick={() => setShowAddPassengerModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h4>➕ افزودن مسافر جدید</h4>
              <div className="modal-form">
                <label>نام کامل *</label>
                <input type="text" value={newPassenger.name} onChange={(e) => setNewPassenger({...newPassenger, name: e.target.value})} />
                <label>کد ملی *</label>
                <input type="text" value={newPassenger.nationalCode} onChange={(e) => setNewPassenger({...newPassenger, nationalCode: e.target.value})} />
                <label>نام کاربری *</label>
                <input type="text" value={newPassenger.username} onChange={(e) => setNewPassenger({...newPassenger, username: e.target.value})} />
                <label>رمز عبور *</label>
                <input type="password" value={newPassenger.password} onChange={(e) => setNewPassenger({...newPassenger, password: e.target.value})} />
                <label>جنسیت</label>
                <select value={newPassenger.gender} onChange={(e) => setNewPassenger({...newPassenger, gender: e.target.value})}>
                  <option value="مرد">مرد</option>
                  <option value="زن">زن</option>
                </select>
                <label>تاریخ تولد</label>
                <input type="date" value={newPassenger.birthDate} onChange={(e) => setNewPassenger({...newPassenger, birthDate: e.target.value})} />
                <label>تلفن *</label>
                <input type="text" value={newPassenger.phone} onChange={(e) => setNewPassenger({...newPassenger, phone: e.target.value})} />
                <label>ایمیل</label>
                <input type="email" value={newPassenger.email} onChange={(e) => setNewPassenger({...newPassenger, email: e.target.value})} />
                <div className="modal-buttons">
                  <button className="save-btn" onClick={() => {
                    if (!newPassenger.name || !newPassenger.nationalCode || !newPassenger.username || !newPassenger.password || !newPassenger.phone) {
                      alert('لطفاً تمام فیلدهای ضروری را پر کنید.');
                      return;
                    }
                    const newId = Math.max(...passengers.map(p => p.id), 0) + 1;
                    setPassengers([...passengers, { 
                      ...newPassenger, 
                      id: newId, 
                      birthDate: newPassenger.birthDate || new Date().toISOString().slice(0,10),
                      registerDate: new Date().toISOString().slice(0,10),
                      bookingsCount: 0,
                      totalSpent: 0
                    }]);
                    setShowAddPassengerModal(false);
                    setNewPassenger({ name: '', nationalCode: '', gender: 'مرد', birthDate: '', phone: '', email: '', username: '', password: '', status: 'active' });
                    alert('مسافر با موفقیت اضافه شد.');
                  }}>✅ ایجاد مسافر</button>
                  <button className="cancel-btn-modal" onClick={() => setShowAddPassengerModal(false)}>❌ انصراف</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* مودال افزودن شرکت هواپیمایی */}
        {showAddAirlineModal && (
          <div className="modal-overlay" onClick={() => setShowAddAirlineModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h4>➕ افزودن شرکت هواپیمایی جدید</h4>
              <div className="modal-form">
                <label>نام شرکت *</label>
                <input type="text" value={newAirline.name} onChange={(e) => setNewAirline({...newAirline, name: e.target.value})} />
                <label>کد شرکت *</label>
                <input type="text" value={newAirline.code} onChange={(e) => setNewAirline({...newAirline, code: e.target.value})} />
                <label>نام کاربری *</label>
                <input type="text" value={newAirline.username} onChange={(e) => setNewAirline({...newAirline, username: e.target.value})} />
                <label>رمز عبور *</label>
                <input type="password" value={newAirline.password} onChange={(e) => setNewAirline({...newAirline, password: e.target.value})} />
                <label>تعداد هواپیما</label>
                <input type="number" value={newAirline.fleetSize} onChange={(e) => setNewAirline({...newAirline, fleetSize: parseInt(e.target.value)})} />
                <label>مسیرهای فعال</label>
                <input type="number" value={newAirline.routes} onChange={(e) => setNewAirline({...newAirline, routes: parseInt(e.target.value)})} />
                <label>شخص تماس *</label>
                <input type="text" value={newAirline.contactPerson} onChange={(e) => setNewAirline({...newAirline, contactPerson: e.target.value})} />
                <label>تلفن *</label>
                <input type="text" value={newAirline.phone} onChange={(e) => setNewAirline({...newAirline, phone: e.target.value})} />
                <label>ایمیل</label>
                <input type="email" value={newAirline.email} onChange={(e) => setNewAirline({...newAirline, email: e.target.value})} />
                <div className="modal-buttons">
                  <button className="save-btn" onClick={() => {
                    if (!newAirline.name || !newAirline.code || !newAirline.username || !newAirline.password || !newAirline.contactPerson || !newAirline.phone) {
                      alert('لطفاً تمام فیلدهای ضروری را پر کنید.');
                      return;
                    }
                    const newId = Math.max(...airlines.map(a => a.id), 0) + 1;
                    setAirlines([...airlines, { 
                      ...newAirline, 
                      id: newId,
                      registerDate: new Date().toISOString().slice(0,10),
                      totalFlights: 0,
                      totalPassengers: 0,
                      revenue: 0
                    }]);
                    setShowAddAirlineModal(false);
                    setNewAirline({ name: '', code: '', fleetSize: 0, routes: 0, contactPerson: '', phone: '', email: '', username: '', password: '', status: 'active' });
                    alert('شرکت هواپیمایی با موفقیت اضافه شد.');
                  }}>✅ ایجاد شرکت</button>
                  <button className="cancel-btn-modal" onClick={() => setShowAddAirlineModal(false)}>❌ انصراف</button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* مودال افزودن پرواز */}
        {showAddFlightModal && (
          <div className="modal-overlay" onClick={() => setShowAddFlightModal(false)}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <h4>➕ افزودن پرواز جدید</h4>
              <div className="modal-form">
                <label>شرکت هواپیمایی *</label>
                <select value={newFlight.airlineId} onChange={(e) => {
                  const airline = airlines.find(a => a.id === parseInt(e.target.value));
                  setNewFlight({...newFlight, airlineId: parseInt(e.target.value)});
                }}>
                  {airlines.filter(a => a.status === 'active').map(a => (
                    <option key={a.id} value={a.id}>{a.name}</option>
                  ))}
                </select>
                <label>شماره پرواز *</label>
                <input type="text" value={newFlight.flightNumber} onChange={(e) => setNewFlight({...newFlight, flightNumber: e.target.value})} />
                <label>مبدأ *</label>
                <input type="text" value={newFlight.origin} onChange={(e) => setNewFlight({...newFlight, origin: e.target.value})} />
                <label>مقصد *</label>
                <input type="text" value={newFlight.destination} onChange={(e) => setNewFlight({...newFlight, destination: e.target.value})} />
                <label>تاریخ و زمان حرکت *</label>
                <input type="datetime-local" value={newFlight.departure} onChange={(e) => setNewFlight({...newFlight, departure: e.target.value})} />
                <label>تاریخ و زمان رسیدن *</label>
                <input type="datetime-local" value={newFlight.arrival} onChange={(e) => setNewFlight({...newFlight, arrival: e.target.value})} />
                <label>قیمت پایه (تومان) *</label>
                <input type="number" value={newFlight.price} onChange={(e) => setNewFlight({...newFlight, price: parseInt(e.target.value)})} />
                <label>صندلی‌های موجود *</label>
                <input type="number" value={newFlight.availableSeats} onChange={(e) => setNewFlight({...newFlight, availableSeats: parseInt(e.target.value)})} />
                <div className="modal-buttons">
                  <button className="save-btn" onClick={() => {
                    const selectedAirline = airlines.find(a => a.id === newFlight.airlineId);
                    if (!newFlight.flightNumber || !newFlight.origin || !newFlight.destination || !newFlight.departure || !newFlight.arrival || newFlight.price <= 0) {
                      alert('لطفاً تمام فیلدهای ضروری را پر کنید.');
                      return;
                    }
                    const newId = Math.max(...flights.map(f => f.id), 0) + 1;
                    setFlights([...flights, { 
                      ...newFlight, 
                      id: newId,
                      airline: selectedAirline?.name || ''
                    }]);
                    setShowAddFlightModal(false);
                    setNewFlight({ airlineId: 1, flightNumber: '', origin: '', destination: '', departure: '', arrival: '', price: 0, duration: '1:30', status: 'active', availableSeats: 0 });
                    alert('پرواز با موفقیت اضافه شد.');
                  }}>✅ ایجاد پرواز</button>
                  <button className="cancel-btn-modal" onClick={() => setShowAddFlightModal(false)}>❌ انصراف</button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default AirlineDashboard;