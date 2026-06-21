// components/AirlineProviderDashboard.jsx
import React, { useState } from 'react';
import '../styles/ProviderDashboard.css';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useNotifications } from '../context/NotificationContext';
import { NotificationProvider } from '../context/NotificationContext';

const AirlineProviderDashboard = () => {
  // const { user } = useAuth();
  const { addNotification } = useNotifications();
  const { user, logout } = useAuth(); // اضافه کردن logout
  const navigate = useNavigate();
  // ---------- اطلاعات پروفایل شرکت هواپیمایی ----------
  const [airlineProfile, setAirlineProfile] = useState({
    id: user?.id || 1,
    name: user?.name || 'احمد نوری',
    email: user?.email || 'ahmad.nouri@iranair.com',
    phone: user?.phone || '09121111111',
    companyName: user?.companyName || 'ایران‌ایر',
    companyCode: user?.code || 'IR',
    address: 'تهران، خیابان آزادی، فرودگاه مهرآباد',
    description: 'بزرگترین شرکت هواپیمایی ایران با بیش از ۷۰ سال سابقه درخشان',
    website: 'www.iranair.com',
    profileImage: null,
    coverImage: null,
    socialMedia: {
      instagram: '@iranair_official',
      telegram: '@iranair_support',
      whatsapp: '021-11111111'
    },
    certifications: ['IATA', 'IOSA', 'ISO 9001']
  });

  // ---------- سرویس‌های پروازی (مسیرها) ----------
  const [flightServices, setFlightServices] = useState([
    {
      id: 1,
      title: 'پرواز تهران - مشهد',
      category: 'داخلی',
      description: 'پرواز روزانه تهران به مشهد با بهترین خدمات',
      duration: '۱ ساعت ۳۰ دقیقه',
      price: 450000,
      status: 'active',
      serviceImage: null,
      features: ['صبحانه گرم', 'پذیرایی ویژه', 'سرگرمی‌های پروازی'],
      createdAt: '2025-01-15',
      origin: 'تهران (مهرآباد)',
      destination: 'مشهد',
      flightNumber: 'IR-720',
      availableSeats: 120,
      totalBookings: 45
    },
    {
      id: 2,
      title: 'پرواز تهران - شیراز',
      category: 'داخلی',
      description: 'پرواز مستقیم تهران به شیراز با ناوگان جدید',
      duration: '۱ ساعت ۲۰ دقیقه',
      price: 380000,
      status: 'active',
      serviceImage: null,
      features: ['خدمات VIP', 'اینترنت رایگان', 'نوشیدنی گرم'],
      createdAt: '2025-02-20',
      origin: 'تهران (امام خمینی)',
      destination: 'شیراز',
      flightNumber: 'IR-315',
      availableSeats: 95,
      totalBookings: 32
    },
    {
      id: 3,
      title: 'پرواز تهران - کیش',
      category: 'داخلی',
      description: 'پرواز ویژه به جزیره کیش با امکانات تفریحی',
      duration: '۱ ساعت ۴۵ دقیقه',
      price: 520000,
      status: 'active',
      serviceImage: null,
      features: ['خدمات تفریحی', 'غذای ویژه', 'سالن VIP'],
      createdAt: '2025-03-10',
      origin: 'تهران (مهرآباد)',
      destination: 'کیش',
      flightNumber: 'IR-150',
      availableSeats: 85,
      totalBookings: 28
    },
    {
      id: 4,
      title: 'پرواز مشهد - اصفهان',
      category: 'داخلی',
      description: 'پرواز اقتصادی مشهد به اصفهان',
      duration: '۱ ساعت ۱۵ دقیقه',
      price: 290000,
      status: 'inactive',
      serviceImage: null,
      features: ['خدمات پایه', 'پذیرایی ساده'],
      createdAt: '2025-01-05',
      origin: 'مشهد',
      destination: 'اصفهان',
      flightNumber: 'IR-210',
      availableSeats: 0,
      totalBookings: 5
    }
  ]);

  // ---------- کلاس‌های پروازی (اشتراک‌ها) ----------
  const [flightClasses, setFlightClasses] = useState([
    { id: 1, name: 'اقتصادی', multiplier: 1, features: 'صندلی استاندارد، خدمات پایه', price: 0 },
    { id: 2, name: 'بیزینس', multiplier: 1.8, features: 'صندلی ارگونومیک، غذای ویژه', price: 0 },
    { id: 3, name: 'فرست کلاس', multiplier: 2.7, features: 'اتاقک اختصاصی، خدمات VIP', price: 0 }
  ]);

  // ---------- بازه‌های زمانی پرواز (Schedule) ----------
  const [flightSchedules, setFlightSchedules] = useState([
    { id: 1, day: 'شنبه', flightId: 1, departure: '08:30', arrival: '10:00', duration: 90, isActive: true, maxPassengers: 120, currentBookings: 85 },
    { id: 2, day: 'شنبه', flightId: 2, departure: '14:15', arrival: '15:35', duration: 80, isActive: true, maxPassengers: 95, currentBookings: 62 },
    { id: 3, day: 'یکشنبه', flightId: 1, departure: '09:00', arrival: '10:30', duration: 90, isActive: true, maxPassengers: 120, currentBookings: 95 },
    { id: 4, day: 'یکشنبه', flightId: 3, departure: '16:00', arrival: '17:45', duration: 105, isActive: true, maxPassengers: 85, currentBookings: 45 },
    { id: 5, day: 'دوشنبه', flightId: 2, departure: '07:20', arrival: '08:40', duration: 80, isActive: false, maxPassengers: 95, currentBookings: 0 },
    { id: 6, day: 'سه‌شنبه', flightId: 4, departure: '11:45', arrival: '13:00', duration: 75, isActive: true, maxPassengers: 100, currentBookings: 30 },
    { id: 7, day: 'چهارشنبه', flightId: 1, departure: '10:00', arrival: '11:30', duration: 90, isActive: true, maxPassengers: 120, currentBookings: 78 },
    { id: 8, day: 'پنجشنبه', flightId: 3, departure: '13:00', arrival: '14:45', duration: 105, isActive: true, maxPassengers: 85, currentBookings: 65 },
    { id: 9, day: 'جمعه', flightId: 2, departure: '08:00', arrival: '09:20', duration: 80, isActive: false, maxPassengers: 95, currentBookings: 0 }
  ]);

  // ---------- رزروهای انجام شده ----------
  const [reservations, setReservations] = useState([
    { 
      id: 1, 
      passengerName: 'علی رضایی', 
      passengerPhone: '09121112222', 
      passengerNationalCode: '1234567890',
      flightTitle: 'پرواز تهران - مشهد', 
      flightNumber: 'IR-720',
      date: '2026-06-15', 
      departureTime: '08:30',
      arrivalTime: '10:00',
      class: 'اقتصادی',
      seatNumber: '12A',
      status: 'pending', 
      price: 450000,
      passengerNote: 'لطفاً غذای مخصوص داشته باشید',
      bookingDate: '2026-06-10'
    },
    { 
      id: 2, 
      passengerName: 'سارا محمدی', 
      passengerPhone: '09123334444', 
      passengerNationalCode: '0987654321',
      flightTitle: 'پرواز تهران - شیراز', 
      flightNumber: 'IR-315',
      date: '2026-06-16', 
      departureTime: '14:15',
      arrivalTime: '15:35',
      class: 'بیزینس',
      seatNumber: '3B',
      status: 'confirmed', 
      price: 684000,
      passengerNote: '',
      bookingDate: '2026-06-11'
    },
    { 
      id: 3, 
      passengerName: 'رضا کریمی', 
      passengerPhone: '09125556666', 
      passengerNationalCode: '1122334455',
      flightTitle: 'پرواز تهران - کیش', 
      flightNumber: 'IR-150',
      date: '2026-06-17', 
      departureTime: '16:00',
      arrivalTime: '17:45',
      class: 'فرست کلاس',
      seatNumber: '1A',
      status: 'pending', 
      price: 1404000,
      passengerNote: 'نیاز به سرویس ویژه دارم',
      bookingDate: '2026-06-12'
    },
    { 
      id: 4, 
      passengerName: 'مریم حسینی', 
      passengerPhone: '09127778888', 
      passengerNationalCode: '5566778899',
      flightTitle: 'پرواز تهران - مشهد', 
      flightNumber: 'IR-720',
      date: '2026-06-18', 
      departureTime: '09:00',
      arrivalTime: '10:30',
      class: 'اقتصادی',
      seatNumber: '14C',
      status: 'completed', 
      price: 450000,
      passengerNote: '',
      bookingDate: '2026-06-13'
    },
    { 
      id: 5, 
      passengerName: 'فاطمه کاظمی', 
      passengerPhone: '09129990000', 
      passengerNationalCode: '6677889900',
      flightTitle: 'پرواز مشهد - اصفهان', 
      flightNumber: 'IR-210',
      date: '2026-06-19', 
      departureTime: '11:45',
      arrivalTime: '13:00',
      class: 'اقتصادی',
      seatNumber: '8B',
      status: 'cancelled', 
      price: 290000,
      passengerNote: 'به دلیل تغییر برنامه لغو شد',
      bookingDate: '2026-06-14'
    },
    { 
      id: 6, 
      passengerName: 'حسین مرادی', 
      passengerPhone: '09121113333', 
      passengerNationalCode: '7788990011',
      flightTitle: 'پرواز تهران - کیش', 
      flightNumber: 'IR-150',
      date: '2026-06-20', 
      departureTime: '13:00',
      arrivalTime: '14:45',
      class: 'بیزینس',
      seatNumber: '4A',
      status: 'confirmed', 
      price: 936000,
      passengerNote: '',
      bookingDate: '2026-06-15'
    }
  ]);

  // ---------- نظرات مسافران ----------
  const [reviews, setReviews] = useState([
    { 
      id: 1, 
      passengerName: 'علی رضایی', 
      flightTitle: 'پرواز تهران - مشهد', 
      rating: 5, 
      comment: 'پرواز عالی، مهمان‌نوازی بی‌نظیر', 
      date: '2026-06-16', 
      response: 'ممنون از نظر شما، خوشحالیم که راضی بودید' 
    },
    { 
      id: 2, 
      passengerName: 'سارا محمدی', 
      flightTitle: 'پرواز تهران - شیراز', 
      rating: 4, 
      comment: 'خوب بود ولی غذا کمی سرد بود', 
      date: '2026-06-17', 
      response: 'متاسفیم، مشکل را بررسی می‌کنیم' 
    },
    { 
      id: 3, 
      passengerName: 'مریم حسینی', 
      flightTitle: 'پرواز تهران - مشهد', 
      rating: 5, 
      comment: 'بسیار حرفه‌ای و دقیق', 
      date: '2026-06-19', 
      response: '' 
    },
    { 
      id: 4, 
      passengerName: 'رضا کریمی', 
      flightTitle: 'پرواز تهران - کیش', 
      rating: 3, 
      comment: 'تاخیر ۳۰ دقیقه‌ای داشت', 
      date: '2026-06-18', 
      response: '' 
    }
  ]);

  // ---------- آمار درآمد ----------
  const [earnings, setEarnings] = useState({
    total: reservations.filter(r => r.status === 'completed' || r.status === 'confirmed').reduce((sum, r) => sum + r.price, 0),
    thisMonth: reservations.filter(r => {
      const rDate = new Date(r.bookingDate);
      const now = new Date();
      return (r.status === 'completed' || r.status === 'confirmed') && 
             rDate.getMonth() === now.getMonth() && 
             rDate.getFullYear() === now.getFullYear();
    }).reduce((sum, r) => sum + r.price, 0),
    pending: reservations.filter(r => r.status === 'pending').reduce((sum, r) => sum + r.price, 0),
    lastMonth: reservations.filter(r => {
      const rDate = new Date(r.bookingDate);
      const now = new Date();
      const lastMonth = now.getMonth() === 0 ? 11 : now.getMonth() - 1;
      const lastMonthYear = now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear();
      return (r.status === 'completed' || r.status === 'confirmed') && 
             rDate.getMonth() === lastMonth && 
             rDate.getFullYear() === lastMonthYear;
    }).reduce((sum, r) => sum + r.price, 0)
  });

  // وضعیت تب فعال
  const [activeTab, setActiveTab] = useState('profile');
  
  // وضعیت‌های ویرایش
  const [editingService, setEditingService] = useState(null);
  const [editingSchedule, setEditingSchedule] = useState(null);
  const [editingClass, setEditingClass] = useState(null);
  const [showAddServiceModal, setShowAddServiceModal] = useState(false);
  const [showAddScheduleModal, setShowAddScheduleModal] = useState(false);
  const [showAddClassModal, setShowAddClassModal] = useState(false);
  const [selectedServiceImage, setSelectedServiceImage] = useState(null);
  const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmNewPassword: ''
  });
  const [passwordError, setPasswordError] = useState('');
  const [passwordSuccess, setPasswordSuccess] = useState('');
  // فرم‌های جدید
  const [newService, setNewService] = useState({
    title: '',
    category: 'داخلی',
    description: '',
    duration: '',
    price: 0,
    origin: '',
    destination: '',
    flightNumber: '',
    availableSeats: 0,
    features: [],
    serviceImage: null
  });
  
  const [newSchedule, setNewSchedule] = useState({
    day: 'شنبه',
    flightId: 1,
    departure: '08:00',
    arrival: '09:30',
    duration: 90,
    isActive: true,
    maxPassengers: 120
  });
  
  const [newClass, setNewClass] = useState({
    name: '',
    multiplier: 1,
    features: '',
    price: 0
  });

  // فیلتر رزروها
  const [reservationFilter, setReservationFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  const handleChangePassword = () => {
    setPasswordError('');
    setPasswordSuccess('');

    // اعتبارسنجی
    if (!passwordData.currentPassword || !passwordData.newPassword || !passwordData.confirmNewPassword) {
      setPasswordError('❌ لطفاً تمام فیلدها را پر کنید.');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      setPasswordError('❌ رمز عبور جدید باید حداقل ۶ کاراکتر باشد.');
      return;
    }

    if (passwordData.newPassword !== passwordData.confirmNewPassword) {
      setPasswordError('❌ رمز عبور جدید و تکرار آن مطابقت ندارند.');
      return;
    }

    // بررسی رمز عبور فعلی
    // برای ادمین: رمز عبور از localStorage خوانده می‌شود
    // برای provider: رمز عبور از user گرفته می‌شود
    let currentPassword = '';
    
    if (user?.role === 'admin') {
      const adminData = JSON.parse(localStorage.getItem('airline_admin'));
      currentPassword = adminData?.password || '';
    } else {
      // برای provider، رمز عبور از user گرفته می‌شود
      // اما باید از localStorage هم چک کنیم
      const providers = JSON.parse(localStorage.getItem('airline_providers') || '[]');
      const provider = providers.find(p => p.id === user?.id);
      currentPassword = provider?.password || user?.password || '';
    }
    
    console.log('Current stored password:', currentPassword);
    console.log('Entered password:', passwordData.currentPassword);

    if (passwordData.currentPassword !== currentPassword) {
      setPasswordError('❌ رمز عبور فعلی اشتباه است.');
      return;
    }

    // به‌روزرسانی رمز عبور
    try {
      if (user?.role === 'admin') {
        // به‌روزرسانی ادمین
        const adminData = JSON.parse(localStorage.getItem('airline_admin'));
        if (adminData) {
          const updatedAdmin = { ...adminData, password: passwordData.newPassword };
          localStorage.setItem('airline_admin', JSON.stringify(updatedAdmin));
        }
      } else {
        // به‌روزرسانی provider
        const providers = JSON.parse(localStorage.getItem('airline_providers') || '[]');
        const index = providers.findIndex(p => p.id === user?.id);
        if (index !== -1) {
          providers[index] = { ...providers[index], password: passwordData.newPassword };
          localStorage.setItem('airline_providers', JSON.stringify(providers));
        }
      }
      
      // به‌روزرسانی user در localStorage
      const currentUser = JSON.parse(localStorage.getItem('airline_user') || '{}');
      if (currentUser && currentUser.id === user?.id) {
        const updatedUser = { ...currentUser, password: passwordData.newPassword };
        localStorage.setItem('airline_user', JSON.stringify(updatedUser));
      }

      // به‌روزرسانی state
      if (user) {
        const updatedUser = { ...user, password: passwordData.newPassword };
        // در context هم به‌روزرسانی می‌شود
      }

      setPasswordSuccess('✅ رمز عبور با موفقیت تغییر یافت.');
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmNewPassword: ''
      });
      
      // بستن مودال بعد از ۲ ثانیه
      setTimeout(() => {
        setShowChangePasswordModal(false);
        setPasswordSuccess('');
      }, 2000);
      
    } catch (error) {
      setPasswordError('❌ خطا در تغییر رمز عبور. لطفاً دوباره تلاش کنید.');
      console.error('Password change error:', error);
    }
  };


const handleLogout = () => {
  if (window.confirm('آیا از خروج از سیستم اطمینان دارید؟')) {
    logout();
    navigate('/');
  }
};


  const handleProfileUpdate = (e) => {
    e.preventDefault();
    alert('اطلاعات شرکت هواپیمایی با موفقیت به‌روزرسانی شد.');
  };

  const handleImageUpload = (e, type) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (type === 'profile') {
          setAirlineProfile({ ...airlineProfile, profileImage: reader.result });
        } else if (type === 'cover') {
          setAirlineProfile({ ...airlineProfile, coverImage: reader.result });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // ---------- توابع مدیریت سرویس‌های پروازی ----------
  const handleServiceImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedServiceImage(reader.result);
        setNewService({ ...newService, serviceImage: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddService = () => {
    if (!newService.title || !newService.origin || !newService.destination || !newService.flightNumber || newService.price <= 0) {
      alert('لطفاً تمام فیلدهای ضروری را پر کنید.');
      return;
    }
    
    const newId = Math.max(...flightServices.map(s => s.id), 0) + 1;
    const serviceToAdd = {
      id: newId,
      title: newService.title,
      category: newService.category,
      description: newService.description || 'پرواز جدید',
      duration: newService.duration || '۱ ساعت',
      price: newService.price,
      status: 'active',
      serviceImage: newService.serviceImage || null,
      features: newService.features.filter(f => f.trim()),
      createdAt: new Date().toISOString().slice(0, 10),
      origin: newService.origin,
      destination: newService.destination,
      flightNumber: newService.flightNumber,
      availableSeats: newService.availableSeats,
      totalBookings: 0
    };
    
    setFlightServices([...flightServices, serviceToAdd]);
    setNewService({ title: '', category: 'داخلی', description: '', duration: '', price: 0, origin: '', destination: '', flightNumber: '', availableSeats: 0, features: [], serviceImage: null });
    setSelectedServiceImage(null);
    setShowAddServiceModal(false);
    alert('مسیر پروازی جدید با موفقیت اضافه شد.');
  };

  const handleEditService = (service) => {
    setEditingService({ ...service });
  };

  const handleSaveService = () => {
    setFlightServices(flightServices.map(s => s.id === editingService.id ? editingService : s));
    setEditingService(null);
    alert('مسیر پروازی با موفقیت ویرایش شد.');
  };

  const handleDeleteService = (serviceId) => {
    if (window.confirm('آیا از حذف این مسیر پروازی اطمینان دارید؟')) {
      setFlightServices(flightServices.filter(s => s.id !== serviceId));
    }
  };

  const handleToggleServiceStatus = (serviceId) => {
    setFlightServices(flightServices.map(s => s.id === serviceId ? { ...s, status: s.status === 'active' ? 'inactive' : 'active' } : s));
  };

  // ---------- توابع مدیریت بازه‌های زمانی پرواز ----------
  const handleAddSchedule = () => {
    if (!newSchedule.day || !newSchedule.departure || !newSchedule.arrival) {
      alert('لطفاً تمام فیلدها را پر کنید.');
      return;
    }
    
    // بررسی تداخل با بازه‌های موجود
    const hasConflict = flightSchedules.some(slot => 
      slot.day === newSchedule.day && 
      slot.isActive &&
      ((newSchedule.departure >= slot.departure && newSchedule.departure < slot.arrival) ||
       (newSchedule.arrival > slot.departure && newSchedule.arrival <= slot.arrival))
    );
    
    if (hasConflict) {
      alert('این بازه زمانی با یکی از بازه‌های موجود تداخل دارد!');
      return;
    }
    
    const newId = Math.max(...flightSchedules.map(s => s.id), 0) + 1;
    const scheduleToAdd = {
      id: newId,
      day: newSchedule.day,
      flightId: newSchedule.flightId,
      departure: newSchedule.departure,
      arrival: newSchedule.arrival,
      duration: newSchedule.duration,
      isActive: newSchedule.isActive,
      maxPassengers: newSchedule.maxPassengers,
      currentBookings: 0
    };
    
    setFlightSchedules([...flightSchedules, scheduleToAdd]);
    setNewSchedule({ day: 'شنبه', flightId: 1, departure: '08:00', arrival: '09:30', duration: 90, isActive: true, maxPassengers: 120 });
    setShowAddScheduleModal(false);
    alert('بازه زمانی جدید با موفقیت اضافه شد.');
  };

  const handleEditSchedule = (schedule) => {
    setEditingSchedule({ ...schedule });
  };

  const handleSaveSchedule = () => {
    setFlightSchedules(flightSchedules.map(s => s.id === editingSchedule.id ? editingSchedule : s));
    setEditingSchedule(null);
    alert('بازه زمانی با موفقیت ویرایش شد.');
  };

  const handleDeleteSchedule = (scheduleId) => {
    if (window.confirm('آیا از حذف این بازه زمانی اطمینان دارید؟')) {
      setFlightSchedules(flightSchedules.filter(s => s.id !== scheduleId));
    }
  };

  const handleToggleScheduleStatus = (scheduleId) => {
    setFlightSchedules(flightSchedules.map(s => s.id === scheduleId ? { ...s, isActive: !s.isActive } : s));
  };

  // ---------- توابع مدیریت کلاس‌های پروازی ----------
  const handleAddClass = () => {
    if (!newClass.name || newClass.multiplier <= 0) {
      alert('لطفاً تمام فیلدها را پر کنید.');
      return;
    }
    
    const newId = Math.max(...flightClasses.map(c => c.id), 0) + 1;
    setFlightClasses([...flightClasses, { ...newClass, id: newId }]);
    setNewClass({ name: '', multiplier: 1, features: '', price: 0 });
    setShowAddClassModal(false);
    alert('کلاس پروازی جدید با موفقیت اضافه شد.');
  };

  const handleEditClass = (flightClass) => {
    setEditingClass({ ...flightClass });
  };

  const handleSaveClass = () => {
    setFlightClasses(flightClasses.map(c => c.id === editingClass.id ? editingClass : c));
    setEditingClass(null);
    alert('کلاس پروازی با موفقیت ویرایش شد.');
  };

  const handleDeleteClass = (classId) => {
    if (window.confirm('آیا از حذف این کلاس پروازی اطمینان دارید؟')) {
      setFlightClasses(flightClasses.filter(c => c.id !== classId));
    }
  };

  // ---------- توابع مدیریت رزروها ----------
  const handleApproveReservation = (resId) => {
    if (window.confirm('آیا از تایید این رزرو اطمینان دارید؟')) {
      const reservation = reservations.find(r => r.id === resId);
      setReservations(reservations.map(r => r.id === resId ? { ...r, status: 'confirmed' } : r));
      updateEarnings();
      addNotification({
       userId: reservation?.passengerId || 1, // باید passengerId داشته باشید
       type: 'booking_approved',
       title: '✅ تایید رزرو',
       message: `رزرو شما برای پرواز ${reservation?.flightTitle} توسط شرکت هواپیمایی تایید شد.`,
       relatedId: resId,
       relatedType: 'booking'
     });
    }

    
  };

  const handleRejectReservation = (resId) => {
    if (window.confirm('آیا از رد این رزرو اطمینان دارید؟')) {
      const reservation = reservations.find(r => r.id === resId);
      setReservations(reservations.map(r => r.id === resId ? { ...r, status: 'rejected' } : r));

      addNotification({
      userId: reservation?.passengerId || 1,
      type: 'booking_rejected',
      title: '❌ رد رزرو',
      message: `متأسفانه رزرو شما برای پرواز ${reservation?.flightTitle} توسط شرکت هواپیمایی رد شد.`,
      relatedId: resId,
      relatedType: 'booking'
    });
    }
  };

  const handleCompleteReservation = (resId) => {
    if (window.confirm('آیا از اتمام این پرواز اطمینان دارید؟')) {
      setReservations(reservations.map(r => r.id === resId ? { ...r, status: 'completed' } : r));
      updateEarnings();
    }
  };

  const handleCancelReservation = (resId) => {
    if (window.confirm('آیا از لغو این رزرو اطمینان دارید؟')) {
      setReservations(reservations.map(r => r.id === resId ? { ...r, status: 'cancelled' } : r));
    }
  };

  const updateEarnings = () => {
    const total = reservations.filter(r => r.status === 'completed' || r.status === 'confirmed').reduce((sum, r) => sum + r.price, 0);
    const thisMonth = reservations.filter(r => {
      const rDate = new Date(r.bookingDate);
      const now = new Date();
      return (r.status === 'completed' || r.status === 'confirmed') && 
             rDate.getMonth() === now.getMonth() && 
             rDate.getFullYear() === now.getFullYear();
    }).reduce((sum, r) => sum + r.price, 0);
    const pending = reservations.filter(r => r.status === 'pending').reduce((sum, r) => sum + r.price, 0);
    
    setEarnings({ total, thisMonth, pending, lastMonth: earnings.lastMonth });
  };

  // فیلتر رزروها
  const getFilteredReservations = () => {
    let filtered = [...reservations];
    
    if (reservationFilter !== 'all') {
      filtered = filtered.filter(r => r.status === reservationFilter);
    }
    
    if (dateFilter) {
      filtered = filtered.filter(r => r.date === dateFilter);
    }
    
    if (searchTerm) {
      filtered = filtered.filter(r => 
        r.passengerName.includes(searchTerm) || 
        r.flightNumber.includes(searchTerm) ||
        r.flightTitle.includes(searchTerm)
      );
    }
    
    return filtered;
  };

  // ---------- توابع مدیریت نظرات ----------
  const handleAddResponse = (reviewId, response) => {
    setReviews(reviews.map(r => r.id === reviewId ? { ...r, response } : r));
    alert('پاسخ شما با موفقیت ثبت شد.');
  };

  // ---------- داده‌های نمودار ----------
  const getMonthlyEarnings = () => {
    const months = ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'];
    const currentMonth = new Date().getMonth();
    
    let data = [];
    for (let i = 5; i >= 0; i--) {
      let monthIndex = (currentMonth - i + 12) % 12;
      let monthName = months[monthIndex];
      let amount = reservations
        .filter(r => {
          const rDate = new Date(r.bookingDate);
          return (r.status === 'completed' || r.status === 'confirmed') && rDate.getMonth() === monthIndex;
        })
        .reduce((sum, r) => sum + r.price, 0);
      data.push({ month: monthName, amount });
    }
    return data;
  };

  const getServiceStats = () => {
    return flightServices.map(service => ({
      name: service.title,
      bookings: reservations.filter(r => r.flightTitle === service.title).length,
      revenue: reservations
        .filter(r => r.flightTitle === service.title && (r.status === 'completed' || r.status === 'confirmed'))
        .reduce((sum, r) => sum + r.price, 0),
      availableSeats: service.availableSeats || 0
    }));
  };

  const monthlyEarnings = getMonthlyEarnings();
  const serviceStats = getServiceStats();
  const maxEarning = Math.max(...monthlyEarnings.map(m => m.amount), 1);

  return (
    <div className="airline-provider-dashboard">
      <aside className="sidebar">
        <div className="logo">
          <h2>✈️ پنل شرکت هواپیمایی</h2>
          <p>{airlineProfile.companyName}</p>
          <small>کد: {airlineProfile.companyCode}</small>
        </div>
        <nav>
          <button className={activeTab === 'profile' ? 'active' : ''} onClick={() => setActiveTab('profile')}>
            👤 پروفایل و اطلاعات تماس
          </button>
          <button className={activeTab === 'services' ? 'active' : ''} onClick={() => setActiveTab('services')}>
            ✈️ مدیریت مسیرهای پروازی
          </button>
          <button className={activeTab === 'classes' ? 'active' : ''} onClick={() => setActiveTab('classes')}>
            🎫 کلاس‌های پروازی
          </button>
          <button className={activeTab === 'schedules' ? 'active' : ''} onClick={() => setActiveTab('schedules')}>
            ⏰ زمان‌بندی پروازها
          </button>
          <button className={activeTab === 'reservations' ? 'active' : ''} onClick={() => setActiveTab('reservations')}>
            📅 مدیریت رزروها
          </button>
          <button className={activeTab === 'earnings' ? 'active' : ''} onClick={() => setActiveTab('earnings')}>
            💰 گزارش درآمد
          </button>
          <button className={activeTab === 'reviews' ? 'active' : ''} onClick={() => setActiveTab('reviews')}>
            ⭐ نظرات مسافران
          </button>
          <button className={activeTab === 'dashboard' ? 'active' : ''} onClick={() => setActiveTab('dashboard')}>
            📊 داشبورد گرافیکی
          </button>


        <button 
                  className="change-password-btn"
                  onClick={() => setShowChangePasswordModal(true)}
                >
                  🔑 تغییر گذرواژه
                </button>
        <button 
          className="logout-btn-header"
          onClick={handleLogout}
        >
          🚪 خروج از سیستم
        </button>
        </nav>
      </aside>

      <main className="main-content">
        {/* ==================== تب پروفایل ==================== */}
        {activeTab === 'profile' && (
          <div className="tab-content">
             <div className="tab-header">
      <h3>👤 اطلاعات شرکت هواپیمایی</h3>
      <div className="profile-actions-header">
      </div>
    </div>

            <form className="profile-form" onSubmit={handleProfileUpdate}>
              {/* بخش تصاویر */}
              <div className="image-section">
                <div className="cover-image-container">
                  {airlineProfile.coverImage ? (
                    <img src={airlineProfile.coverImage} alt="Cover" className="cover-image" />
                  ) : (
                    <div className="cover-placeholder">✈️ تصویر کاور شرکت</div>
                  )}
                  <label className="upload-btn cover-upload">
                    📸 آپلود کاور
                    <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'cover')} hidden />
                  </label>
                </div>
                <div className="profile-image-container">
                  {airlineProfile.profileImage ? (
                    <img src={airlineProfile.profileImage} alt="Profile" className="profile-image" />
                  ) : (
                    <div className="profile-placeholder">✈️</div>
                  )}
                  <label className="upload-btn profile-upload">
                    آپلود لوگو
                    <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'profile')} hidden />
                  </label>
                </div>
              </div>

              {/* اطلاعات اصلی */}
              <div className="form-grid">
                <div className="form-group">
                  <label>نام مدیر *</label>
                  <input type="text" value={airlineProfile.name} onChange={(e) => setAirlineProfile({...airlineProfile, name: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>نام شرکت *</label>
                  <input type="text" value={airlineProfile.companyName} onChange={(e) => setAirlineProfile({...airlineProfile, companyName: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>کد شرکت *</label>
                  <input type="text" value={airlineProfile.companyCode} onChange={(e) => setAirlineProfile({...airlineProfile, companyCode: e.target.value.toUpperCase()})} />
                </div>
                <div className="form-group">
                  <label>ایمیل *</label>
                  <input type="email" value={airlineProfile.email} onChange={(e) => setAirlineProfile({...airlineProfile, email: e.target.value})} />
                </div>
                <div className="form-group">
                  <label>شماره تماس *</label>
                  <input type="tel" value={airlineProfile.phone} onChange={(e) => setAirlineProfile({...airlineProfile, phone: e.target.value})} />
                </div>
              
              </div>

              <button type="submit" className="save-profile-btn">💾 ذخیره تغییرات</button>
            </form>
          </div>
        )}

        {/* ==================== تب مدیریت مسیرهای پروازی ==================== */}
        {activeTab === 'services' && (
          <div className="tab-content">
            <div className="tab-header">
              <h3>✈️ مدیریت مسیرهای پروازی</h3>
              <button className="add-button" onClick={() => setShowAddServiceModal(true)}>
                ➕ افزودن مسیر جدید
              </button>
            </div>

            <div className="services-grid">
              {flightServices.map(service => (
                <div key={service.id} className={`service-card ${service.status === 'inactive' ? 'inactive' : ''}`}>
                  {service.serviceImage && (
                    <div className="service-image-container">
                      <img src={service.serviceImage} alt={service.title} className="service-image" />
                    </div>
                  )}
                  <div className="service-header">
                    <h4>{service.title}</h4>
                    <button className={`status-toggle ${service.status}`} onClick={() => handleToggleServiceStatus(service.id)}>
                      {service.status === 'active' ? 'فعال' : 'غیرفعال'}
                    </button>
                  </div>
                  <div className="service-category">📁 {service.category}</div>
                  <div className="service-route">🗺️ {service.origin} → {service.destination}</div>
                  <div className="service-flight">✈️ شماره پرواز: {service.flightNumber}</div>
                  <p className="service-description">{service.description}</p>
                  <div className="service-details">
                    <span>⏱️ {service.duration}</span>
                    <span>💰 {service.price.toLocaleString()} تومان</span>
                    <span>💺 {service.availableSeats} صندلی</span>
                    <span>📊 {service.totalBookings || 0} رزرو</span>
                  </div>
                  <div className="service-features">
                    {service.features.map((feature, idx) => (
                      <span key={idx} className="feature-tag">✓ {feature}</span>
                    ))}
                  </div>
                  <div className="service-actions">
                    <button className="edit-btn" onClick={() => handleEditService(service)}>✏️ ویرایش</button>
                    <button className="delete-btn" onClick={() => handleDeleteService(service.id)}>🗑️ حذف</button>
                  </div>
                </div>
              ))}
            </div>

            {/* مودال ویرایش سرویس */}
            {editingService && (
              <div className="modal-overlay" onClick={() => setEditingService(null)}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                  <h4>✏️ ویرایش مسیر پروازی</h4>
                  <div className="modal-form">
                    <label>عنوان</label>
                    <input type="text" value={editingService.title} onChange={(e) => setEditingService({...editingService, title: e.target.value})} />
                    <label>دسته‌بندی</label>
                    <input type="text" value={editingService.category} onChange={(e) => setEditingService({...editingService, category: e.target.value})} />
                    <label>مبدأ</label>
                    <input type="text" value={editingService.origin} onChange={(e) => setEditingService({...editingService, origin: e.target.value})} />
                    <label>مقصد</label>
                    <input type="text" value={editingService.destination} onChange={(e) => setEditingService({...editingService, destination: e.target.value})} />
                    <label>شماره پرواز</label>
                    <input type="text" value={editingService.flightNumber} onChange={(e) => setEditingService({...editingService, flightNumber: e.target.value})} />
                    <label>توضیحات</label>
                    <textarea value={editingService.description} onChange={(e) => setEditingService({...editingService, description: e.target.value})} rows="3" />
                    <label>مدت زمان</label>
                    <input type="text" value={editingService.duration} onChange={(e) => setEditingService({...editingService, duration: e.target.value})} />
                    <label>قیمت (تومان)</label>
                    <input type="number" value={editingService.price} onChange={(e) => setEditingService({...editingService, price: parseInt(e.target.value)})} />
                    <label>صندلی‌های موجود</label>
                    <input type="number" value={editingService.availableSeats} onChange={(e) => setEditingService({...editingService, availableSeats: parseInt(e.target.value)})} />
                    <div className="modal-buttons">
                      <button className="save-btn" onClick={handleSaveService}>💾 ذخیره</button>
                      <button className="cancel-btn-modal" onClick={() => setEditingService(null)}>❌ انصراف</button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* مودال افزودن سرویس جدید */}
            {showAddServiceModal && (
              <div className="modal-overlay" onClick={() => setShowAddServiceModal(false)}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                  <h4>➕ افزودن مسیر پروازی جدید</h4>
                  <div className="modal-form">
                    <label>عنوان *</label>
                    <input type="text" value={newService.title} onChange={(e) => setNewService({...newService, title: e.target.value})} placeholder="مثال: پرواز تهران - مشهد" />
                    <label>دسته‌بندی</label>
                    <select value={newService.category} onChange={(e) => setNewService({...newService, category: e.target.value})}>
                      <option value="داخلی">داخلی</option>
                      <option value="بین‌المللی">بین‌المللی</option>
                      <option value="چارتر">چارتر</option>
                    </select>
                    <label>مبدأ *</label>
                    <input type="text" value={newService.origin} onChange={(e) => setNewService({...newService, origin: e.target.value})} placeholder="تهران (مهرآباد)" />
                    <label>مقصد *</label>
                    <input type="text" value={newService.destination} onChange={(e) => setNewService({...newService, destination: e.target.value})} placeholder="مشهد" />
                    <label>شماره پرواز *</label>
                    <input type="text" value={newService.flightNumber} onChange={(e) => setNewService({...newService, flightNumber: e.target.value})} placeholder="IR-720" />
                    <label>توضیحات</label>
                    <textarea value={newService.description} onChange={(e) => setNewService({...newService, description: e.target.value})} rows="3" />
                    <label>مدت زمان</label>
                    <input type="text" value={newService.duration} onChange={(e) => setNewService({...newService, duration: e.target.value})} placeholder="۱ ساعت ۳۰ دقیقه" />
                    <label>قیمت (تومان) *</label>
                    <input type="number" value={newService.price} onChange={(e) => setNewService({...newService, price: parseInt(e.target.value)})} />
                    <label>صندلی‌های موجود</label>
                    <input type="number" value={newService.availableSeats} onChange={(e) => setNewService({...newService, availableSeats: parseInt(e.target.value)})} />
                    <label>تصویر سرویس (اختیاری)</label>
                    <input type="file" accept="image/*" onChange={handleServiceImageUpload} />
                    {selectedServiceImage && (
                      <div className="image-preview">
                        <img src={selectedServiceImage} alt="Service" style={{ maxWidth: '100px', maxHeight: '100px' }} />
                      </div>
                    )}
                    <div className="modal-buttons">
                      <button className="save-btn" onClick={handleAddService}>✅ ایجاد مسیر</button>
                      <button className="cancel-btn-modal" onClick={() => setShowAddServiceModal(false)}>❌ انصراف</button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== تب کلاس‌های پروازی ==================== */}
        {activeTab === 'classes' && (
          <div className="tab-content">
            <div className="tab-header">
              <h3>🎫 کلاس‌های پروازی</h3>
              <button className="add-button" onClick={() => setShowAddClassModal(true)}>
                ➕ افزودن کلاس جدید
              </button>
            </div>

            <div className="classes-grid">
              {flightClasses.map(cls => (
                <div key={cls.id} className="class-card">
                  <h4>{cls.name}</h4>
                  <div className="class-multiplier">ضریب: {cls.multiplier}x</div>
                  <div className="class-features">{cls.features}</div>
                  <div className="service-actions">
                    <button className="edit-btn" onClick={() => handleEditClass(cls)}>✏️ ویرایش</button>
                    <button className="delete-btn" onClick={() => handleDeleteClass(cls.id)}>🗑️ حذف</button>
                  </div>
                </div>
              ))}
            </div>

            {/* مودال‌های کلاس */}
            {editingClass && (
              <div className="modal-overlay" onClick={() => setEditingClass(null)}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                  <h4>✏️ ویرایش کلاس پروازی</h4>
                  <div className="modal-form">
                    <label>نام کلاس</label>
                    <input type="text" value={editingClass.name} onChange={(e) => setEditingClass({...editingClass, name: e.target.value})} />
                    <label>ضریب قیمت</label>
                    <input type="number" step="0.1" value={editingClass.multiplier} onChange={(e) => setEditingClass({...editingClass, multiplier: parseFloat(e.target.value)})} />
                    <label>ویژگی‌ها</label>
                    <input type="text" value={editingClass.features} onChange={(e) => setEditingClass({...editingClass, features: e.target.value})} />
                    <div className="modal-buttons">
                      <button className="save-btn" onClick={handleSaveClass}>💾 ذخیره</button>
                      <button className="cancel-btn-modal" onClick={() => setEditingClass(null)}>❌ انصراف</button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {showAddClassModal && (
              <div className="modal-overlay" onClick={() => setShowAddClassModal(false)}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                  <h4>➕ افزودن کلاس پروازی جدید</h4>
                  <div className="modal-form">
                    <label>نام کلاس *</label>
                    <input type="text" value={newClass.name} onChange={(e) => setNewClass({...newClass, name: e.target.value})} placeholder="مثال: سوپر اقتصادی" />
                    <label>ضریب قیمت *</label>
                    <input type="number" step="0.1" value={newClass.multiplier} onChange={(e) => setNewClass({...newClass, multiplier: parseFloat(e.target.value)})} placeholder="1.5" />
                    <label>ویژگی‌ها</label>
                    <input type="text" value={newClass.features} onChange={(e) => setNewClass({...newClass, features: e.target.value})} placeholder="صندلی بزرگتر، غذای ویژه" />
                    <div className="modal-buttons">
                      <button className="save-btn" onClick={handleAddClass}>✅ ایجاد کلاس</button>
                      <button className="cancel-btn-modal" onClick={() => setShowAddClassModal(false)}>❌ انصراف</button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== تب زمان‌بندی پروازها ==================== */}
        {activeTab === 'schedules' && (
          <div className="tab-content">
            <div className="tab-header">
              <h3>⏰ زمان‌بندی پروازها</h3>
              <button className="add-button" onClick={() => setShowAddScheduleModal(true)}>
                ➕ افزودن زمان‌بندی
              </button>
            </div>

            <div className="schedules-container">
              {['شنبه', 'یکشنبه', 'دوشنبه', 'سه‌شنبه', 'چهارشنبه', 'پنجشنبه', 'جمعه'].map(day => {
                const daySchedules = flightSchedules.filter(s => s.day === day);
                if (daySchedules.length === 0) return null;
                return (
                  <div key={day} className="day-section">
                    <h4>{day}</h4>
                    <div className="schedules-grid">
                      {daySchedules.map(schedule => {
                        const flight = flightServices.find(f => f.id === schedule.flightId);
                        return (
                          <div key={schedule.id} className={`schedule-card ${!schedule.isActive ? 'inactive' : ''} ${schedule.currentBookings >= schedule.maxPassengers ? 'full' : ''}`}>
                            <div className="schedule-time">
                              🛫 {schedule.departure} → 🛬 {schedule.arrival}
                            </div>
                            <div className="schedule-flight">
                              {flight ? flight.flightNumber : 'نامشخص'} | {flight ? flight.title : ''}
                            </div>
                            <div className="schedule-info">
                              <span>⏱️ {schedule.duration} دقیقه</span>
                              <span>👥 {schedule.currentBookings}/{schedule.maxPassengers}</span>
                            </div>
                            <div className="schedule-actions">
                              <button className={`status-toggle ${schedule.isActive ? 'active' : 'inactive'}`} onClick={() => handleToggleScheduleStatus(schedule.id)}>
                                {schedule.isActive ? 'فعال' : 'غیرفعال'}
                              </button>
                              <button className="edit-btn-small" onClick={() => handleEditSchedule(schedule)}>✏️</button>
                              <button className="delete-btn-small" onClick={() => handleDeleteSchedule(schedule.id)}>🗑️</button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>
            

            {/* مودال‌های زمان‌بندی */}
            {editingSchedule && (
              <div className="modal-overlay" onClick={() => setEditingSchedule(null)}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                  <h4>✏️ ویرایش زمان‌بندی</h4>
                  <div className="modal-form">
                    <label>روز هفته</label>
                    <select value={editingSchedule.day} onChange={(e) => setEditingSchedule({...editingSchedule, day: e.target.value})}>
                      <option value="شنبه">شنبه</option>
                      <option value="یکشنبه">یکشنبه</option>
                      <option value="دوشنبه">دوشنبه</option>
                      <option value="سه‌شنبه">سه‌شنبه</option>
                      <option value="چهارشنبه">چهارشنبه</option>
                      <option value="پنجشنبه">پنجشنبه</option>
                      <option value="جمعه">جمعه</option>
                    </select>
                    <label>مسیر پروازی</label>
                    <select value={editingSchedule.flightId} onChange={(e) => setEditingSchedule({...editingSchedule, flightId: parseInt(e.target.value)})}>
                      {flightServices.map(f => (
                        <option key={f.id} value={f.id}>{f.title} ({f.flightNumber})</option>
                      ))}
                    </select>
                    <label>ساعت حرکت</label>
                    <input type="time" value={editingSchedule.departure} onChange={(e) => setEditingSchedule({...editingSchedule, departure: e.target.value})} />
                    <label>ساعت رسیدن</label>
                    <input type="time" value={editingSchedule.arrival} onChange={(e) => setEditingSchedule({...editingSchedule, arrival: e.target.value})} />
                    <label>حداکثر مسافر</label>
                    <input type="number" value={editingSchedule.maxPassengers} onChange={(e) => setEditingSchedule({...editingSchedule, maxPassengers: parseInt(e.target.value)})} />
                    <div className="modal-buttons">
                      <button className="save-btn" onClick={handleSaveSchedule}>💾 ذخیره</button>
                      <button className="cancel-btn-modal" onClick={() => setEditingSchedule(null)}>❌ انصراف</button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {showAddScheduleModal && (
              <div className="modal-overlay" onClick={() => setShowAddScheduleModal(false)}>
                <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                  <h4>➕ افزودن زمان‌بندی جدید</h4>
                  <div className="modal-form">
                    <label>روز هفته *</label>
                    <select value={newSchedule.day} onChange={(e) => setNewSchedule({...newSchedule, day: e.target.value})}>
                      <option value="شنبه">شنبه</option>
                      <option value="یکشنبه">یکشنبه</option>
                      <option value="دوشنبه">دوشنبه</option>
                      <option value="سه‌شنبه">سه‌شنبه</option>
                      <option value="چهارشنبه">چهارشنبه</option>
                      <option value="پنجشنبه">پنجشنبه</option>
                      <option value="جمعه">جمعه</option>
                    </select>
                    <label>مسیر پروازی *</label>
                    <select value={newSchedule.flightId} onChange={(e) => setNewSchedule({...newSchedule, flightId: parseInt(e.target.value)})}>
                      {flightServices.filter(f => f.status === 'active').map(f => (
                        <option key={f.id} value={f.id}>{f.title} ({f.flightNumber})</option>
                      ))}
                    </select>
                    <label>ساعت حرکت *</label>
                    <input type="time" value={newSchedule.departure} onChange={(e) => setNewSchedule({...newSchedule, departure: e.target.value})} />
                    <label>ساعت رسیدن *</label>
                    <input type="time" value={newSchedule.arrival} onChange={(e) => setNewSchedule({...newSchedule, arrival: e.target.value})} />
                    <label>مدت (دقیقه)</label>
                    <input type="number" value={newSchedule.duration} onChange={(e) => setNewSchedule({...newSchedule, duration: parseInt(e.target.value)})} />
                    <label>حداکثر مسافر</label>
                    <input type="number" value={newSchedule.maxPassengers} onChange={(e) => setNewSchedule({...newSchedule, maxPassengers: parseInt(e.target.value)})} />
                    <div className="modal-buttons">
                      <button className="save-btn" onClick={handleAddSchedule}>✅ ایجاد زمان‌بندی</button>
                      <button className="cancel-btn-modal" onClick={() => setShowAddScheduleModal(false)}>❌ انصراف</button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ==================== تب مدیریت رزروها ==================== */}
        {activeTab === 'reservations' && (
          <div className="tab-content">
            <div className="tab-header">
              <h3>📅 مدیریت رزرو بلیط</h3>
              <div className="stats-badge">
                در انتظار: {reservations.filter(r => r.status === 'pending').length} | 
                تایید شده: {reservations.filter(r => r.status === 'confirmed').length} | 
                انجام شده: {reservations.filter(r => r.status === 'completed').length}
              </div>
            </div>

            <div className="filter-section">
              <div className="filter-group">
                <label>فیلتر وضعیت:</label>
                <select value={reservationFilter} onChange={(e) => setReservationFilter(e.target.value)}>
                  <option value="all">همه</option>
                  <option value="pending">در انتظار</option>
                  <option value="confirmed">تایید شده</option>
                  <option value="completed">انجام شده</option>
                  <option value="cancelled">لغو شده</option>
                  <option value="rejected">رد شده</option>
                </select>
              </div>
              <div className="filter-group">
                <label>جستجو:</label>
                <input type="text" placeholder="نام یا شماره پرواز..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
              </div>
              <div className="filter-group">
                <label>تاریخ:</label>
                <input type="date" value={dateFilter} onChange={(e) => setDateFilter(e.target.value)} />
                {dateFilter && <button className="clear-filter-btn" onClick={() => setDateFilter('')}>✖</button>}
              </div>
            </div>

            <div className="reservations-list">
              {getFilteredReservations().map(res => (
                <div key={res.id} className={`reservation-card status-${res.status}`}>
                  <div className="reservation-header">
                    <div className="passenger-info">
                      <h4>{res.passengerName}</h4>
                      <span className="passenger-details">🆔 {res.passengerNationalCode} | 📞 {res.passengerPhone}</span>
                    </div>
                    <div className={`status-badge ${res.status}`}>
                      {res.status === 'pending' ? '⏳ در انتظار' : 
                       res.status === 'confirmed' ? '✅ تایید شده' : 
                       res.status === 'completed' ? '✔️ انجام شده' : 
                       res.status === 'cancelled' ? '❌ لغو شده' : '🚫 رد شده'}
                    </div>
                  </div>
                  <div className="reservation-details">
                    <div className="detail-item">
                      <span>✈️ پرواز:</span>
                      <strong>{res.flightTitle} ({res.flightNumber})</strong>
                    </div>
                    <div className="detail-item">
                      <span>📅 تاریخ:</span>
                      <strong>{res.date}</strong>
                    </div>
                    <div className="detail-item">
                      <span>⏰ ساعت:</span>
                      <strong>{res.departureTime} → {res.arrivalTime}</strong>
                    </div>
                    <div className="detail-item">
                      <span>🎫 کلاس:</span>
                      <strong>{res.class}</strong>
                    </div>
                    <div className="detail-item">
                      <span>💺 صندلی:</span>
                      <strong>{res.seatNumber}</strong>
                    </div>
                    <div className="detail-item">
                      <span>💰 مبلغ:</span>
                      <strong>{res.price.toLocaleString()} تومان</strong>
                    </div>
                    {res.passengerNote && (
                      <div className="detail-item full">
                        <span>📝 یادداشت:</span>
                        <p>{res.passengerNote}</p>
                      </div>
                    )}
                  </div>
                  <div className="reservation-actions">
                    {res.status === 'pending' && (
                      <>
                        <button className="approve-btn" onClick={() => handleApproveReservation(res.id)}>✅ تایید</button>
                        <button className="reject-btn" onClick={() => handleRejectReservation(res.id)}>❌ رد</button>
                      </>
                    )}
                    {res.status === 'confirmed' && (
                      <button className="complete-btn" onClick={() => handleCompleteReservation(res.id)}>✔️ اتمام پرواز</button>
                    )}
                    {(res.status === 'pending' || res.status === 'confirmed') && (
                      <button className="cancel-btn" onClick={() => handleCancelReservation(res.id)}>🚫 لغو رزرو</button>
                    )}
                  </div>
                </div>
              ))}
              {getFilteredReservations().length === 0 && (
                <div className="empty-state">📭 هیچ رزروی یافت نشد.</div>
              )}
            </div>
          </div>
        )}

        {/* ==================== تب گزارش درآمد ==================== */}
        {activeTab === 'earnings' && (
          <div className="tab-content">
            <div className="tab-header">
              <h3>💰 گزارش درآمد</h3>
            </div>

            <div className="earnings-cards">
              <div className="earning-card total">
                <div className="earning-icon">💰</div>
                <div className="earning-info">
                  <h4>کل درآمد</h4>
                  <p className="earning-amount">{earnings.total.toLocaleString()} تومان</p>
                </div>
              </div>
              <div className="earning-card this-month">
                <div className="earning-icon">📅</div>
                <div className="earning-info">
                  <h4>درآمد این ماه</h4>
                  <p className="earning-amount">{earnings.thisMonth.toLocaleString()} تومان</p>
                </div>
              </div>
              <div className="earning-card pending">
                <div className="earning-icon">⏳</div>
                <div className="earning-info">
                  <h4>درآمد در انتظار</h4>
                  <p className="earning-amount">{earnings.pending.toLocaleString()} تومان</p>
                </div>
              </div>
              <div className="earning-card last-month">
                <div className="earning-icon">📊</div>
                <div className="earning-info">
                  <h4>درآمد ماه قبل</h4>
                  <p className="earning-amount">{earnings.lastMonth.toLocaleString()} تومان</p>
                </div>
              </div>
            </div>

            <div className="earnings-details">
              <h4>📊 جزئیات درآمد بر اساس مسیر پروازی</h4>
              <div className="service-earnings-table">
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>مسیر پروازی</th>
                      <th>شماره پرواز</th>
                      <th>تعداد رزرو</th>
                      <th>درآمد کل</th>
                      <th>صندلی‌های موجود</th>
                    </tr>
                  </thead>
                  <tbody>
                    {serviceStats.map((stat, idx) => {
                      const service = flightServices.find(s => s.title === stat.name);
                      return (
                        <tr key={idx}>
                          <td>{stat.name}</td>
                          <td>{service?.flightNumber || '-'}</td>
                          <td>{stat.bookings} بار</td>
                          <td>{stat.revenue.toLocaleString()} تومان</td>
                          <td>{stat.availableSeats}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ==================== تب نظرات مسافران ==================== */}
        {activeTab === 'reviews' && (
          <div className="tab-content">
            <div className="tab-header">
              <h3>⭐ نظرات و امتیازات مسافران</h3>
              <div className="stats-badge">
                میانگین امتیاز: {(reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length || 0).toFixed(1)} ⭐
              </div>
            </div>

            <div className="reviews-container">
              {reviews.map(review => (
                <div key={review.id} className="review-card">
                  <div className="review-header">
                    <div className="reviewer-info">
                      <h4>{review.passengerName}</h4>
                      <span className="flight-name">✈️ {review.flightTitle}</span>
                    </div>
                    <div className="rating">
                      {'⭐'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                    </div>
                  </div>
                  <p className="review-comment">"{review.comment}"</p>
                  <div className="review-date">{review.date}</div>
                  {review.response ? (
                    <div className="provider-response">
                      <strong>پاسخ شرکت:</strong>
                      <p>{review.response}</p>
                    </div>
                  ) : (
                    <div className="response-form">
                      <textarea placeholder="پاسخ خود را بنویسید..." id={`response-${review.id}`} rows="2" />
                      <button onClick={() => {
                        const response = document.getElementById(`response-${review.id}`).value;
                        if (response.trim()) handleAddResponse(review.id, response);
                      }}>ارسال پاسخ</button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ==================== تب داشبورد گرافیکی ==================== */}
        {activeTab === 'dashboard' && (
          <div className="tab-content">
            <div className="tab-header">
              <h3>📊 داشبورد گرافیکی شرکت هواپیمایی</h3>
            </div>

            <div className="quick-stats">
              <div className="quick-stat">
                <div className="quick-stat-value">{flightServices.filter(s => s.status === 'active').length}</div>
                <div className="quick-stat-label">مسیر فعال</div>
              </div>
              <div className="quick-stat">
                <div className="quick-stat-value">{flightSchedules.filter(s => s.isActive).length}</div>
                <div className="quick-stat-label">زمان‌بندی فعال</div>
              </div>
              <div className="quick-stat">
                <div className="quick-stat-value">{reservations.filter(r => r.status === 'pending').length}</div>
                <div className="quick-stat-label">رزرو در انتظار</div>
              </div>
              <div className="quick-stat">
                <div className="quick-stat-value">{(reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length || 0).toFixed(1)}</div>
                <div className="quick-stat-label">میانگین امتیاز</div>
              </div>
            </div>

            <div className="graph-container">
              <h4>📈 روند درآمد ماهانه</h4>
              <div className="bar-chart">
                {monthlyEarnings.map((data, idx) => (
                  <div key={idx} className="bar-wrapper">
                    <div 
                      className="bar earnings-bar" 
                      style={{ 
                        height: `${(data.amount / maxEarning) * 200}px`,
                        backgroundColor: '#1abc9c'
                      }}
                    >
                      {data.amount > 0 && (data.amount / 1000).toFixed(0) + 'k'}
                    </div>
                    <span>{data.month}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="graph-container">
              <h4>📊 آمار مسیرهای پروازی</h4>
              <div className="flight-stats">
                {serviceStats.map((stat, idx) => {
                  const maxBookings = Math.max(...serviceStats.map(s => s.bookings), 1);
                  return (
                    <div key={idx} className="stat-bar-wrapper">
                      <div className="stat-label">{stat.name}</div>
                      <div className="stat-bar-container">
                        <div 
                          className="stat-bar" 
                          style={{ 
                            width: `${(stat.bookings / maxBookings) * 100}%`,
                            backgroundColor: '#3498db'
                          }}
                        >
                          {stat.bookings} رزرو
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {showChangePasswordModal && (
        <div className="modal-overlay" onClick={() => {
          setShowChangePasswordModal(false);
          setPasswordError('');
          setPasswordSuccess('');
          setPasswordData({
            currentPassword: '',
            newPassword: '',
            confirmNewPassword: ''
          });
        }}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h4>🔑 تغییر گذرواژه</h4>
            
            {passwordError && (
              <div className="error-message">{passwordError}</div>
            )}
            
            {passwordSuccess && (
              <div className="success-message">{passwordSuccess}</div>
            )}
            
            <div className="modal-form">
              <div className="form-group">
                <label>رمز عبور فعلی *</label>
                <div className="password-input-wrapper">
                  <input 
                    type="password" 
                    placeholder="رمز عبور فعلی را وارد کنید"
                    value={passwordData.currentPassword}
                    onChange={(e) => setPasswordData({
                      ...passwordData,
                      currentPassword: e.target.value
                    })}
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label>رمز عبور جدید *</label>
                <div className="password-input-wrapper">
                  <input 
                    type="password" 
                    placeholder="رمز عبور جدید را وارد کنید (حداقل ۶ کاراکتر)"
                    value={passwordData.newPassword}
                    onChange={(e) => setPasswordData({
                      ...passwordData,
                      newPassword: e.target.value
                    })}
                  />
                </div>
              </div>
              
              <div className="form-group">
                <label>تکرار رمز عبور جدید *</label>
                <div className="password-input-wrapper">
                  <input 
                    type="password" 
                    placeholder="رمز عبور جدید را مجدداً وارد کنید"
                    value={passwordData.confirmNewPassword}
                    onChange={(e) => setPasswordData({
                      ...passwordData,
                      confirmNewPassword: e.target.value
                    })}
                  />
                </div>
              </div>
              
              <div className="password-hint">
                <small>⚠️ رمز عبور باید حداقل ۶ کاراکتر باشد.</small>
              </div>
              
              <div className="modal-buttons">
                <button className="save-btn" onClick={handleChangePassword}>
                  💾 تغییر گذرواژه
                </button>
                <button 
                  className="cancel-btn-modal" 
                  onClick={() => {
                    setShowChangePasswordModal(false);
                    setPasswordError('');
                    setPasswordSuccess('');
                    setPasswordData({
                      currentPassword: '',
                      newPassword: '',
                      confirmNewPassword: ''
                    });
                  }}
                >
                  ❌ انصراف
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      </main>
    </div>
  );
};

export default AirlineProviderDashboard;