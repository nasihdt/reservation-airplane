// components/CustomerDashboard.jsx
import React, { useState, useEffect } from 'react';
import '../styles/CustomerDashboard.css';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import PaymentGateway from './PaymentGateway';
import { useNotifications } from '../context/NotificationContext';
import NotificationBell from '../components/NotificationBell';

const CustomerDashboard = () => {

  const { addNotification } = useNotifications();
  const { user, logout, updateUser } = useAuth();
  const navigate = useNavigate();
  const [showPaymentGateway, setShowPaymentGateway] = useState(false);
const [selectedBookingForPayment, setSelectedBookingForPayment] = useState(null);
  // ---------- اطلاعات پروفایل مشتری ----------
  const [customerProfile, setCustomerProfile] = useState({
    id: user?.id || 1,
    name: user?.name || 'علی رضایی',
    email: user?.email || 'ali@example.com',
    phone: user?.phone || '09121111111',
    nationalCode: user?.nationalCode || '1234567890',
    birthDate: user?.birthDate || '1985-03-15',
    gender: user?.gender || 'مرد',
    joinDate: user?.registerDate || '2025-01-15',
    profileImage: null,
    address: 'تهران، خیابان ولیعصر، پلاک ۱۲۳',
    passportNumber: 'P12345678'
  });

  // ---------- لیست پروازها (سرویس‌ها) ----------
  const [allFlights, setAllFlights] = useState([
    { 
      id: 1, 
      name: 'پرواز تهران - مشهد', 
      category: 'داخلی', 
      airline: 'ایران‌ایر', 
      flightNumber: 'IR-720',
      price: 450000, 
      duration: '۱ ساعت ۳۰ دقیقه', 
      rating: 4.5, 
      reviews: 23, 
      image: null, 
      description: 'پرواز روزانه تهران به مشهد با بهترین خدمات',
      origin: 'تهران (مهرآباد)',
      destination: 'مشهد',
      availableSeats: 120
    },
    { 
      id: 2, 
      name: 'پرواز تهران - شیراز', 
      category: 'داخلی', 
      airline: 'ماهان‌ایر', 
      flightNumber: 'MH-315',
      price: 380000, 
      duration: '۱ ساعت ۲۰ دقیقه', 
      rating: 4.2, 
      reviews: 15, 
      image: null, 
      description: 'پرواز مستقیم تهران به شیراز با ناوگان جدید',
      origin: 'تهران (امام خمینی)',
      destination: 'شیراز',
      availableSeats: 95
    },
    { 
      id: 3, 
      name: 'پرواز تهران - کیش', 
      category: 'داخلی', 
      airline: 'کیش‌ایر', 
      flightNumber: 'KI-150',
      price: 520000, 
      duration: '۱ ساعت ۴۵ دقیقه', 
      rating: 4.8, 
      reviews: 8, 
      image: null, 
      description: 'پرواز ویژه به جزیره کیش با امکانات تفریحی',
      origin: 'تهران (مهرآباد)',
      destination: 'کیش',
      availableSeats: 85
    },
    { 
      id: 4, 
      name: 'پرواز مشهد - اصفهان', 
      category: 'داخلی', 
      airline: 'آسمان‌ایر', 
      flightNumber: 'AS-210',
      price: 290000, 
      duration: '۱ ساعت ۱۵ دقیقه', 
      rating: 4.3, 
      reviews: 32, 
      image: null, 
      description: 'پرواز اقتصادی مشهد به اصفهان',
      origin: 'مشهد',
      destination: 'اصفهان',
      availableSeats: 0
    },
    { 
      id: 5, 
      name: 'پرواز شیراز - تهران', 
      category: 'داخلی', 
      airline: 'ایران‌ایر', 
      flightNumber: 'IR-845',
      price: 410000, 
      duration: '۱ ساعت ۲۰ دقیقه', 
      rating: 4.7, 
      reviews: 12, 
      image: null, 
      description: 'پرواز برگشت شیراز به تهران',
      origin: 'شیراز',
      destination: 'تهران (امام خمینی)',
      availableSeats: 95
    },
    { 
      id: 6, 
      name: 'پرواز اصفهان - مشهد', 
      category: 'داخلی', 
      airline: 'ماهان‌ایر', 
      flightNumber: 'MH-430',
      price: 350000, 
      duration: '۱ ساعت ۱۰ دقیقه', 
      rating: 4.1, 
      reviews: 18, 
      image: null, 
      description: 'پرواز مستقیم اصفهان به مشهد',
      origin: 'اصفهان',
      destination: 'مشهد',
      availableSeats: 60
    }
  ]);

  // ---------- فیلترهای جستجو ----------
  const [searchFilters, setSearchFilters] = useState({
    name: '',
    category: '',
    airline: '',
    origin: '',
    destination: '',
    minPrice: '',
    maxPrice: '',
    date: ''
  });
  
  const [filteredFlights, setFilteredFlights] = useState(allFlights);
  const [isSearching, setIsSearching] = useState(false);

  // ---------- پرواز انتخاب شده برای مشاهده جزئیات ----------
  const [selectedFlight, setSelectedFlight] = useState(null);
  const [availableSchedules, setAvailableSchedules] = useState([]);
  const [selectedSchedule, setSelectedSchedule] = useState(null);
  const [selectedClass, setSelectedClass] = useState('اقتصادی');
  
  // ---------- کلاس‌های پروازی ----------
  const [flightClasses] = useState([
    { id: 1, name: 'اقتصادی', multiplier: 1, features: 'صندلی استاندارد، خدمات پایه' },
    { id: 2, name: 'بیزینس', multiplier: 1.8, features: 'صندلی ارگونومیک، غذای ویژه' },
    { id: 3, name: 'فرست کلاس', multiplier: 2.7, features: 'اتاقک اختصاصی، خدمات VIP' }
  ]);

  const [showChangePasswordModal, setShowChangePasswordModal] = useState(false);
const [passwordData, setPasswordData] = useState({
  currentPassword: '',
  newPassword: '',
  confirmNewPassword: ''
});
const [passwordError, setPasswordError] = useState('');
const [passwordSuccess, setPasswordSuccess] = useState('');
  // ---------- رزروهای مشتری ----------
  const [myBookings, setMyBookings] = useState([
    { 
      id: 1, 
      flightName: 'پرواز تهران - مشهد', 
      flightNumber: 'IR-720',
      airline: 'ایران‌ایر',
      date: '2026-06-20', 
      departureTime: '08:30',
      arrivalTime: '10:00',
      class: 'اقتصادی',
      seatNumber: '12A',
      status: 'confirmed', 
      price: 450000, 
      createdAt: '2026-06-15T10:00:00',
      origin: 'تهران (مهرآباد)',
      destination: 'مشهد'
    },
    { 
      id: 2, 
      flightName: 'پرواز تهران - شیراز', 
      flightNumber: 'MH-315',
      airline: 'ماهان‌ایر',
      date: '2026-06-22', 
      departureTime: '14:15',
      arrivalTime: '15:35',
      class: 'بیزینس',
      seatNumber: '3B',
      status: 'pending', 
      price: 684000, 
      createdAt: '2026-06-16T14:30:00',
      origin: 'تهران (امام خمینی)',
      destination: 'شیراز'
    },
    { 
      id: 3, 
      flightName: 'پرواز تهران - کیش', 
      flightNumber: 'KI-150',
      airline: 'کیش‌ایر',
      date: '2026-06-25', 
      departureTime: '16:00',
      arrivalTime: '17:45',
      class: 'فرست کلاس',
      seatNumber: '1A',
      status: 'confirmed', 
      price: 1404000, 
      createdAt: '2026-06-10T09:00:00',
      origin: 'تهران (مهرآباد)',
      destination: 'کیش'
    },
    { 
      id: 4, 
      flightName: 'پرواز مشهد - اصفهان', 
      flightNumber: 'AS-210',
      airline: 'آسمان‌ایر',
      date: '2026-06-19', 
      departureTime: '11:45',
      arrivalTime: '13:00',
      class: 'اقتصادی',
      seatNumber: '8B',
      status: 'completed', 
      price: 290000, 
      createdAt: '2026-06-05T08:00:00',
      origin: 'مشهد',
      destination: 'اصفهان'
    }
  ]);

  // ---------- نظرات و امتیازات ----------
  const [myReviews, setMyReviews] = useState([
    { id: 1, flightName: 'پرواز تهران - مشهد', rating: 5, comment: 'پرواز عالی و به موقع', date: '2026-06-18' }
  ]);
  
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [reviewForFlight, setReviewForFlight] = useState(null);
  const [newReview, setNewReview] = useState({ rating: 5, comment: '' });

  // ---------- وضعیت تب فعال ----------
  const [activeTab, setActiveTab] = useState('flights');
  
  // ---------- وضعیت مودال‌ها ----------
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [showImageUploadModal, setShowImageUploadModal] = useState(false);

  // ---------- تایمر برای مهلت لغو رزرو ----------
  const [cancelDeadlines, setCancelDeadlines] = useState({});
  
  // ==================== بخش نظرات - افزودن فرم ثبت نظر جدید ====================
// در قسمت state ها اضافه کنید:
const [showAddReviewModal, setShowAddReviewModal] = useState(false);
const [newReviewData, setNewReviewData] = useState({
  flightName: '',
  rating: 5,
  comment: ''
});

// تابع برای باز کردن مودال ثبت نظر جدید
const handleOpenAddReview = () => {
  setNewReviewData({
    flightName: '',
    rating: 5,
    comment: ''
  });
  setShowAddReviewModal(true);
};

// تابع برای ثبت نظر جدید
const handleAddNewReview = () => {
  if (!newReviewData.flightName) {
    alert('لطفاً نام پرواز را وارد کنید.');
    return;
  }
  if (!newReviewData.comment.trim()) {
    alert('لطفاً نظر خود را وارد کنید.');
    return;
  }

  const newReview = {
    id: myReviews.length + 1,
    flightName: newReviewData.flightName,
    rating: newReviewData.rating,
    comment: newReviewData.comment,
    date: new Date().toISOString().slice(0, 10)
  };

  setMyReviews([newReview, ...myReviews]);
  setShowAddReviewModal(false);
  setNewReviewData({ flightName: '', rating: 5, comment: '' });
  alert('✅ نظر شما با موفقیت ثبت شد.');
};
  // ---------- جستجوی پویا (AJAX-like) ----------
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      performSearch();
    }, 300);

    return () => clearTimeout(delayDebounce);
  }, [searchFilters]);

  const performSearch = () => {
    setIsSearching(true);
    
    setTimeout(() => {
      let filtered = [...allFlights];
      
      if (searchFilters.name) {
        filtered = filtered.filter(f => f.name.toLowerCase().includes(searchFilters.name.toLowerCase()));
      }
      if (searchFilters.category) {
        filtered = filtered.filter(f => f.category === searchFilters.category);
      }
      if (searchFilters.airline) {
        filtered = filtered.filter(f => f.airline.toLowerCase().includes(searchFilters.airline.toLowerCase()));
      }
      if (searchFilters.origin) {
        filtered = filtered.filter(f => f.origin.toLowerCase().includes(searchFilters.origin.toLowerCase()));
      }
      if (searchFilters.destination) {
        filtered = filtered.filter(f => f.destination.toLowerCase().includes(searchFilters.destination.toLowerCase()));
      }
      if (searchFilters.minPrice) {
        filtered = filtered.filter(f => f.price >= parseInt(searchFilters.minPrice));
      }
      if (searchFilters.maxPrice) {
        filtered = filtered.filter(f => f.price <= parseInt(searchFilters.maxPrice));
      }
      if (searchFilters.date) {
        filtered = filtered.filter(f => {
          // شبیه‌سازی فیلتر تاریخ (در واقع باید بر اساس زمان‌بندی پروازها باشد)
          return true;
        });
      }
      
      setFilteredFlights(filtered);
      setIsSearching(false);
    }, 500);
  };

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setSearchFilters(prev => ({ ...prev, [name]: value }));
  };

  const resetFilters = () => {
    setSearchFilters({ name: '', category: '', airline: '', origin: '', destination: '', minPrice: '', maxPrice: '', date: '' });
    setFilteredFlights(allFlights);
  };

  // ---------- مشاهده بازه‌های زمانی آزاد یک پرواز ----------
  const handleViewFlightDetails = (flight) => {
    setSelectedFlight(flight);
    
    // شبیه‌سازی دریافت زمان‌بندی پرواز از سرور
    const mockSchedules = [
      { id: 1, date: '2026-06-25', departure: '08:30', arrival: '10:00', availableSeats: 45, isAvailable: true },
      { id: 2, date: '2026-06-25', departure: '14:15', arrival: '15:45', availableSeats: 12, isAvailable: true },
      { id: 3, date: '2026-06-25', departure: '20:00', arrival: '21:30', availableSeats: 0, isAvailable: false },
      { id: 4, date: '2026-06-26', departure: '09:00', arrival: '10:30', availableSeats: 32, isAvailable: true },
      { id: 5, date: '2026-06-26', departure: '16:00', arrival: '17:30', availableSeats: 8, isAvailable: true },
      { id: 6, date: '2026-06-27', departure: '07:20', arrival: '08:50', availableSeats: 55, isAvailable: true },
    ];
    setAvailableSchedules(mockSchedules);
    setSelectedSchedule(null);
    setSelectedClass('اقتصادی');
    setShowBookingModal(true);
  };

  // ---------- محاسبه قیمت بر اساس کلاس پروازی ----------
  const calculatePrice = (basePrice, className) => {
    const classData = flightClasses.find(c => c.name === className);
    return classData ? Math.round(basePrice * classData.multiplier) : basePrice;
  };

  // قبل از return و بعد از توابع موجود اضافه کنید:

// ==================== تابع تغییر گذرواژه ====================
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

  // بررسی رمز عبور فعلی (شبیه‌سازی)
  // در حالت واقعی باید با backend چک شود
  if (passwordData.currentPassword !== 'admin123') {
    setPasswordError('❌ رمز عبور فعلی اشتباه است.');
    return;
  }

  // شبیه‌سازی ذخیره رمز عبور جدید
  setTimeout(() => {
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
  }, 500);
};
   
   const handlePaymentSuccess = (paymentData) => {
  // به‌روزرسانی وضعیت رزرو به paid
  setMyBookings(prevBookings => 
    prevBookings.map(b => 
      b.id === selectedBookingForPayment?.id 
        ? { 
            ...b, 
            status: 'paid', 
            paymentDate: paymentData.paymentDate,
            transactionId: paymentData.transactionId,
            paymentStatus: 'paid'
          } 
        : b
    )
  );
  
  setShowPaymentGateway(false);
  setSelectedBookingForPayment(null);


   addNotification({
    userId: user.id,
    type: 'payment_success',
    title: '💰 پرداخت موفق',
    message: `پرداخت مبلغ ${selectedBookingForPayment?.price?.toLocaleString()} تومان برای پرواز ${selectedBookingForPayment?.flightName} با موفقیت انجام شد. کد پیگیری: ${paymentData.transactionId}`,
    relatedId: selectedBookingForPayment?.id,
    relatedType: 'payment'
  });
  
  // 🔔 اعلان برای شرکت هواپیمایی
  const airlineUser = airlines.find(a => a.name === selectedBookingForPayment?.airline);
  if (airlineUser) {
    addNotification({
      userId: airlineUser.id,
      type: 'payment_success',
      title: '💰 پرداخت انجام شد',
      message: `مسافر ${user.name} مبلغ ${selectedBookingForPayment?.price?.toLocaleString()} تومان را برای پرواز ${selectedBookingForPayment?.flightName} پرداخت کرد.`,
      relatedId: selectedBookingForPayment?.id,
      relatedType: 'payment'
    });
  }
  
  alert('✅ پرداخت با موفقیت انجام شد. کد پیگیری: ' + paymentData.transactionId);
};

  const handleOpenPayment = (booking) => {
  // جلوگیری از پرداخت مجدد
  if (booking.status === 'paid') {
    alert('❌ این رزرو قبلاً پرداخت شده است.');
    return;
  }
  
  setSelectedBookingForPayment(booking);
  setShowPaymentGateway(true);
};


  // ---------- ثبت رزرو جدید ----------
  const handleBooking = () => {
    if (!selectedSchedule) {
      alert('لطفاً یک بازه زمانی را انتخاب کنید.');
      return;
    }
     const hasConflict = myBookings.some(booking => {
    if (booking.status === 'cancelled' || booking.status === 'rejected') return false;
    
    const existingDate = new Date(`${booking.date}T${booking.departureTime}`);
    const newDate = new Date(`${selectedSchedule.date}T${selectedSchedule.departure}`);
    
    // بررسی هم‌پوشانی زمانی (همان پرواز یا پرواز دیگر)
    return (
      booking.flightNumber === selectedFlight.flightNumber &&
      existingDate.getTime() === newDate.getTime()
    );
  });

  if (hasConflict) {
    alert('❌ این بازه زمانی قبلاً توسط شما رزرو شده است.');
    return;
  }

    const finalPrice = calculatePrice(selectedFlight.price, selectedClass);
    const classData = flightClasses.find(c => c.name === selectedClass);

    const newBooking = {
      id: myBookings.length + 1,
      flightName: selectedFlight.name,
      flightNumber: selectedFlight.flightNumber,
      airline: selectedFlight.airline,
      date: selectedSchedule.date,
      departureTime: selectedSchedule.departure,
      arrivalTime: selectedSchedule.arrival,
      class: selectedClass,
      seatNumber: `${String.fromCharCode(65 + Math.floor(Math.random() * 10))}${Math.floor(Math.random() * 30) + 1}`,
      status: 'pending',
      price: finalPrice,
      createdAt: new Date().toISOString(),
      origin: selectedFlight.origin,
      destination: selectedFlight.destination
    };

    setMyBookings([newBooking, ...myBookings]);
    setShowBookingModal(false);
    setSelectedFlight(null);
    setSelectedSchedule(null);


     addNotification({
    userId: user.id,
    type: 'new_booking',
    title: '📅 رزرو جدید',
    message: `رزرو شما برای پرواز ${newBooking.flightName} با موفقیت ثبت شد. منتظر تأیید شرکت هواپیمایی باشید.`,
    relatedId: newBooking.id,
    relatedType: 'booking'
  });
  
  // 🔔 اعلان برای شرکت هواپیمایی (ارائه‌دهنده)
  const airlineUser = airlines.find(a => a.id === selectedFlight.airlineId);
  if (airlineUser) {
    addNotification({
      userId: airlineUser.id,
      type: 'new_booking',
      title: '📅 درخواست رزرو جدید',
      message: `مسافر ${user.name} درخواست رزرو برای پرواز ${newBooking.flightName} را ثبت کرد.`,
      relatedId: newBooking.id,
      relatedType: 'booking'
    });
  }
    alert('رزرو بلیط شما با موفقیت ثبت شد. منتظر تأیید شرکت هواپیمایی باشید.');
  };

  // ---------- لغو رزرو (با محدودیت ۲ ساعت قبل) ----------
  const canCancelBooking = (booking) => {
    const now = new Date();
    const bookingDateTime = new Date(`${booking.date}T${booking.departureTime}`);
    const hoursDiff = (bookingDateTime - now) / (1000 * 60 * 60);
    
    return hoursDiff > 2 && (booking.status === 'pending' || booking.status === 'confirmed');
  };

  const getTimeRemainingForCancel = (booking) => {
    const now = new Date();
    const bookingDateTime = new Date(`${booking.date}T${booking.departureTime}`);
    const hoursDiff = (bookingDateTime - now) / (1000 * 60 * 60);
    
    if (hoursDiff <= 2) return null;
    
    const remainingHours = Math.floor(hoursDiff - 2);
    const remainingMinutes = Math.floor(((hoursDiff - 2) - remainingHours) * 60);
    
    return { hours: remainingHours, minutes: remainingMinutes };
  };

  const handleCancelBooking = (bookingId) => {
    const booking = myBookings.find(b => b.id === bookingId);
    
    if (!canCancelBooking(booking)) {
      alert('❌ امکان لغو این رزرو وجود ندارد. فقط تا ۲ ساعت قبل از زمان پرواز می‌توانید لغو کنید.');
      return;
    }
    
    if (window.confirm('آیا از لغو این رزرو اطمینان دارید؟')) {
      setMyBookings(myBookings.map(b => 
        b.id === bookingId ? { ...b, status: 'cancelled' } : b
      ));

    addNotification({
      userId: user.id,
      type: 'booking_cancelled',
      title: '🚫 لغو رزرو',
      message: `رزرو شما برای پرواز ${booking.flightName} با موفقیت لغو شد.`,
      relatedId: booking.id,
      relatedType: 'booking'
    });
    
    // 🔔 اعلان برای شرکت هواپیمایی
    const airlineUser = airlines.find(a => a.name === booking.airline);
    if (airlineUser) {
      addNotification({
        userId: airlineUser.id,
        type: 'booking_cancelled',
        title: '🚫 لغو رزرو توسط مسافر',
        message: `مسافر ${user.name} رزرو پرواز ${booking.flightName} را لغو کرد.`,
        relatedId: booking.id,
        relatedType: 'booking'
      });
    }  
      alert('✅ رزرو شما با موفقیت لغو شد.');
    }
  };

  // ---------- ارسال نظر و امتیاز برای پرواز ----------
  const handleSubmitReview = () => {
    if (!newReview.comment.trim()) {
      alert('لطفاً نظر خود را وارد کنید.');
      return;
    }

    const review = {
      id: myReviews.length + 1,
      flightName: reviewForFlight,
      rating: newReview.rating,
      comment: newReview.comment,
      date: new Date().toISOString().slice(0, 10)
    };

    setMyReviews([review, ...myReviews]);
    setShowReviewModal(false);
    setReviewForFlight(null);
    setNewReview({ rating: 5, comment: '' });
    alert('✅ نظر شما با موفقیت ثبت شد.');
  };

  // ---------- آپلود تصویر پروفایل ----------
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setCustomerProfile({ ...customerProfile, profileImage: reader.result });
        setShowImageUploadModal(false);
        alert('✅ تصویر پروفایل با موفقیت آپلود شد.');
      };
      reader.readAsDataURL(file);
    }
  };

  // ---------- به‌روزرسانی پروفایل ----------
  const handleProfileUpdate = (e) => {
    e.preventDefault();
    if (updateUser) {
      updateUser({
        name: customerProfile.name,
        email: customerProfile.email,
        phone: customerProfile.phone
      });
    }
    setShowProfileModal(false);
    alert('✅ اطلاعات پروفایل با موفقیت به‌روزرسانی شد.');
  };

  // ---------- خروج از سیستم ----------
  const handleLogout = () => {
    if (window.confirm('آیا از خروج از سیستم اطمینان دارید؟')) {
      logout();
      navigate('/');
    }
  };

  // دسته‌بندی‌های یکتا برای فیلتر
  const categories = [...new Set(allFlights.map(f => f.category))];
  const airlines = [...new Set(allFlights.map(f => f.airline))];
  const origins = [...new Set(allFlights.map(f => f.origin))];
  const destinations = [...new Set(allFlights.map(f => f.destination))];

  return (
    <div className="customer-dashboard">
      <aside className="sidebar">
        <div className="profile-summary">
          <div className="avatar" onClick={() => setShowProfileModal(true)}>
            {customerProfile.profileImage ? (
              <img src={customerProfile.profileImage} alt="Profile" />
            ) : (
              <div className="avatar-placeholder">👤</div>
            )}
          </div>
          <h3>{customerProfile.name}</h3>
          <p>{customerProfile.email}</p>
          <div className="profile-actions">
            <button className="edit-profile-btn" onClick={() => setShowProfileModal(true)}>
              ✏️ ویرایش پروفایل
            </button>
            
            <button className="logout-btn" onClick={handleLogout}>
              🚪 خروج
            </button>
            <button 
      className="change-password-btn-sidebar" 
      onClick={() => setShowChangePasswordModal(true)}
    >
      🔑 تغییر گذرواژه
    </button>
          </div>
        </div>
        
        <nav>
          <button className={activeTab === 'flights' ? 'active' : ''} onClick={() => setActiveTab('flights')}>
            ✈️ جستجوی پروازها
          </button>
          <button className={activeTab === 'bookings' ? 'active' : ''} onClick={() => setActiveTab('bookings')}>
            🎫 رزروهای من
          </button>
          <button className={activeTab === 'reviews' ? 'active' : ''} onClick={() => setActiveTab('reviews')}>
            ⭐ نظرات من
          </button>
        </nav>

        {/* در سایدبار، بعد از نویگیشن و قبل از بستن aside اضافه کنید: */}

{/* ==================== بخش کاربر در سایدبار ==================== */}

      </aside>

      <main className="main-content">
        {/* ==================== تب جستجوی پروازها ==================== */}
        {activeTab === 'flights' && (
          <div className="tab-content">
            <div className="tab-header">
              <h3>✈️ جستجوی پروازها</h3>
            </div>

            {/* فرم فیلتر پیشرفته */}
            {/* ==================== فرم فیلتر پیشرفته (دو ردیفی) ==================== */}
<div className="filter-section">
  <div className="filter-header">
    <h4>🔍 فیلتر پیشرفته پروازها</h4>
    <button className="reset-btn" onClick={resetFilters}>
      🔄 پاک کردن همه
    </button>
  </div>
  
  {/* ردیف اول: فیلدهای اصلی */}
  <div className="filter-row">
    <div className="filter-group">
      <label>✈️ نام پرواز</label>
      <input 
        type="text" 
        name="name"
        placeholder="جستجو بر اساس نام..."
        value={searchFilters.name}
        onChange={handleFilterChange}
      />
    </div>
    <div className="filter-group">
      <label>📁 دسته‌بندی</label>
      <select name="category" value={searchFilters.category} onChange={handleFilterChange}>
        <option value="">همه دسته‌ها</option>
        {categories.map(cat => (
          <option key={cat} value={cat}>{cat}</option>
        ))}
      </select>
    </div>
    <div className="filter-group">
      <label>🏢 شرکت هواپیمایی</label>
      <select name="airline" value={searchFilters.airline} onChange={handleFilterChange}>
        <option value="">همه شرکت‌ها</option>
        {airlines.map(air => (
          <option key={air} value={air}>{air}</option>
        ))}
      </select>
    </div>
    <div className="filter-group">
      <label>🛫 مبدأ</label>
      <select name="origin" value={searchFilters.origin} onChange={handleFilterChange}>
        <option value="">همه</option>
        {origins.map(org => (
          <option key={org} value={org}>{org}</option>
        ))}
      </select>
    </div>
  </div>

  {/* ردیف دوم: فیلدهای تکمیلی */}
  <div className="filter-row">
    <div className="filter-group">
      <label>🛬 مقصد</label>
      <select name="destination" value={searchFilters.destination} onChange={handleFilterChange}>
        <option value="">همه</option>
        {destinations.map(dest => (
          <option key={dest} value={dest}>{dest}</option>
        ))}
      </select>
    </div>
    <div className="filter-group">
      <label>💰 قیمت از</label>
      <input 
        type="number" 
        name="minPrice"
        placeholder="حداقل قیمت"
        value={searchFilters.minPrice}
        onChange={handleFilterChange}
      />
    </div>
    <div className="filter-group">
      <label>💰 قیمت تا</label>
      <input 
        type="number" 
        name="maxPrice"
        placeholder="حداکثر قیمت"
        value={searchFilters.maxPrice}
        onChange={handleFilterChange}
      />
    </div>
    <div className="filter-group">
      <label>📅 تاریخ پرواز</label>
      <input 
        type="date" 
        name="date"
        value={searchFilters.date}
        onChange={handleFilterChange}
      />
    </div>
  </div>

  {/* نمایش تعداد نتایج */}
  <div className="filter-results">
    <span>
      <strong>{filteredFlights.length}</strong> پرواز پیدا شد
    </span>
    {isSearching && (
      <span className="searching-text">
        <span className="spinner-small"></span> در حال جستجو...
      </span>
    )}
  </div>
</div>

            {/* نشانگر جستجو */}
            {isSearching && (
              <div className="searching-indicator">
                <div className="spinner"></div>
                <span>در حال جستجوی پروازها...</span>
              </div>
            )}

            {/* لیست پروازها */}
            <div className="flights-grid">
              {filteredFlights.map(flight => (
                <div key={flight.id} className="flight-card">
                  <div className="flight-image">
                    {flight.image ? (
                      <img src={flight.image} alt={flight.name} />
                    ) : (
                      <div className="image-placeholder">✈️</div>
                    )}
                  </div>
                  <div className="flight-info">
                    <h4>{flight.name}</h4>
                    <div className="flight-meta">
                      <span className="category">{flight.category}</span>
                      <span className="airline">{flight.airline}</span>
                      <span className="flight-number">{flight.flightNumber}</span>
                    </div>
                    <div className="flight-route">
                      🛫 {flight.origin} → 🛬 {flight.destination}
                    </div>
                    <div className="flight-rating">
                      {'⭐'.repeat(Math.floor(flight.rating))}
                      <span>({flight.reviews} نظر)</span>
                    </div>
                    <p className="flight-description">{flight.description}</p>
                    <div className="flight-footer">
                      <div className="price">{flight.price.toLocaleString()} تومان</div>
                      <div className="duration">⏱️ {flight.duration}</div>
                      <div className="seats">💺 {flight.availableSeats} صندلی</div>
                    </div>
                    <button 
                      className="book-btn"
                      onClick={() => handleViewFlightDetails(flight)}
                      disabled={flight.availableSeats === 0}
                    >
                      {flight.availableSeats === 0 ? '❌ پر' : '✈️ مشاهده و رزرو'}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {filteredFlights.length === 0 && !isSearching && (
              <div className="empty-state">🔍 هیچ پروازی با این مشخصات یافت نشد.</div>
            )}
          </div>
        )}

        {/* ==================== تب رزروهای من ==================== */}
        {activeTab === 'bookings' && (
          <div className="tab-content">
            <div className="tab-header">
              <h3>🎫 رزروهای من</h3>
            </div>

            <div className="bookings-list">
              {myBookings.map(booking => {
                const timeRemaining = getTimeRemainingForCancel(booking);
                const canCancel = canCancelBooking(booking);
                
                return (
                  <div key={booking.id} className={`booking-card status-${booking.status}`}>
                    <div className="booking-header">
                      <div className="flight-info-res">
                        <h4>{booking.flightName}</h4>
                        <span className="flight-number">{booking.flightNumber}</span>
                        <span className="airline-name">{booking.airline}</span>
                      </div>
                      <div className={`status-badge ${booking.status}`}>
                        {booking.status === 'pending' ? '⏳ در انتظار تأیید' : 
                         booking.status === 'confirmed' ? '✅ تأیید شده' : 
                         booking.status === 'cancelled' ? '❌ لغو شده' : '✔️ انجام شده'}
                      </div>
                    </div>
                    
                    <div className="booking-route">
                      🛫 {booking.origin} → 🛬 {booking.destination}
                    </div>

                    <div className="booking-details">
                      <div className="detail-item">
                        <span>📅 تاریخ:</span>
                        <strong>{booking.date}</strong>
                      </div>
                      <div className="detail-item">
                        <span>⏰ ساعت:</span>
                        <strong>{booking.departureTime} → {booking.arrivalTime}</strong>
                      </div>
                      <div className="detail-item">
                        <span>🎫 کلاس:</span>
                        <strong>{booking.class}</strong>
                      </div>
                      <div className="detail-item">
                        <span>💺 صندلی:</span>
                        <strong>{booking.seatNumber}</strong>
                      </div>
                      <div className="detail-item">
                        <span>💰 مبلغ:</span>
                        <strong>{booking.price.toLocaleString()} تومان</strong>
                      </div>
                    </div>

                    {/* نمایش زمان باقی مانده تا پایان مهلت لغو */}
                    {timeRemaining && booking.status !== 'cancelled' && booking.status !== 'completed' && (
                      <div className="cancel-deadline">
                        ⏰ زمان باقی مانده تا پایان مهلت لغو: 
                        <strong> {timeRemaining.hours} ساعت و {timeRemaining.minutes} دقیقه</strong>
                      </div>
                    )}

                    <div className="booking-actions">
                      {canCancel && booking.status !== 'cancelled' && (
                        <button 
                          className="cancel-btn"
                          onClick={() => handleCancelBooking(booking.id)}
                        >
                           لغو رزرو
                        </button>
                      )}
                      
                      {!canCancel && booking.status !== 'cancelled' && booking.status !== 'completed' && (
                        <div className="cancel-disabled">
                          ⚠️ فقط تا ۲ ساعت قبل از زمان پرواز امکان لغو وجود دارد
                        </div>
                      )}

                      {booking.status === 'completed' && (
                        <button 
                          className="review-btn"
                          onClick={() => {
                            setReviewForFlight(booking.flightName);
                            setShowReviewModal(true);
                          }}
                        >
                          ⭐ ثبت نظر و امتیاز
                        </button>
                      )}

                      {/* ================ دکمه پرداخت ================ */}
              {/* فقط برای رزروهای در انتظار یا تایید شده که پرداخت نشده‌اند */}
              {(booking.status === 'pending' || booking.status === 'confirmed') && booking.paymentStatus !== 'paid' && (
                <button 
                  className="pay-btn-booking"
                  onClick={() => handleOpenPayment(booking)}
                >
                   پرداخت
                </button>
              )}

              {/* ================ نمایش وضعیت پرداخت ================ */}
              {booking.paymentStatus === 'paid' && (
                <span className="payment-status paid">✅ پرداخت شده</span>
              )}
              {booking.paymentStatus !== 'paid' && booking.status !== 'cancelled' && booking.status !== 'completed' && (
                <span className="payment-status unpaid">⏳ پرداخت نشده</span>
              )}
                    </div>
                  </div>
                );
              })}

              {myBookings.length === 0 && (
                <div className="empty-state">📭 هیچ رزروی ثبت نکرده‌اید.</div>
              )}
            </div>
          </div>
        )}

        {/* ==================== تب نظرات من ==================== */}
{activeTab === 'reviews' && (
  <div className="tab-content">
    <div className="tab-header">
      <h3>⭐ نظرات و امتیازات من</h3>
      <button className="add-review-btn" onClick={handleOpenAddReview}>
        ➕ ثبت نظر جدید
      </button>
    </div>

    <div className="reviews-list">
      {myReviews.map(review => (
        <div key={review.id} className="review-card">
          <div className="review-header">
            <h4>✈️ {review.flightName}</h4>
            <div className="rating">
              {'⭐'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
            </div>
          </div>
          <p className="review-comment">"{review.comment}"</p>
          <div className="review-date">📅 {review.date}</div>
        </div>
      ))}

      {myReviews.length === 0 && (
        <div className="empty-state">
          ⭐ هنوز نظری ثبت نکرده‌اید.
          <button className="empty-state-btn" onClick={handleOpenAddReview}>
            ثبت اولین نظر
          </button>
        </div>
      )}
    </div>
  </div>
)}
      </main>

      {/* ==================== مودال تغییر گذرواژه ==================== */}
{showChangePasswordModal && (
  <div className="modal-overlay" onClick={() => setShowChangePasswordModal(false)}>
    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
      <div className="modal-header">
        <h4>🔑 تغییر گذرواژه</h4>
        <button 
          className="modal-close-btn" 
          onClick={() => {
            setShowChangePasswordModal(false);
            setPasswordError('');
            setPasswordSuccess('');
            setPasswordData({ currentPassword: '', newPassword: '', confirmNewPassword: '' });
          }}
        >
          ✖
        </button>
      </div>
      
      {passwordError && (
        <div className="alert alert-danger">{passwordError}</div>
      )}
      
      {passwordSuccess && (
        <div className="alert alert-success">{passwordSuccess}</div>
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
              disabled={!!passwordSuccess}
            />
            <span className="password-icon">🔒</span>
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
              disabled={!!passwordSuccess}
            />
            <span className="password-icon">🔑</span>
          </div>
          <small className="password-hint">⚠️ رمز عبور باید حداقل ۶ کاراکتر باشد.</small>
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
              disabled={!!passwordSuccess}
            />
            <span className="password-icon">✅</span>
          </div>
        </div>
        
        <div className="password-rules">
          <p>🔹 رمز عبور باید حداقل ۶ کاراکتر باشد</p>
          <p>🔹 برای امنیت بیشتر از ترکیب حروف و اعداد استفاده کنید</p>
        </div>
        
        <div className="modal-buttons">
          <button 
            className="save-btn" 
            onClick={handleChangePassword}
            disabled={!!passwordSuccess}
          >
            {passwordSuccess ? '✅ تغییر یافت' : '💾 تغییر گذرواژه'}
          </button>
          <button 
            className="cancel-btn-modal" 
            onClick={() => {
              setShowChangePasswordModal(false);
              setPasswordError('');
              setPasswordSuccess('');
              setPasswordData({ currentPassword: '', newPassword: '', confirmNewPassword: '' });
            }}
          >
            ❌ انصراف
          </button>
        </div>
      </div>
    </div>
  </div>
)}

      {/* ==================== مودال رزرو بلیط ==================== */}
      {showBookingModal && selectedFlight && (
        <div className="modal-overlay" onClick={() => setShowBookingModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h4>✈️ رزرو بلیط: {selectedFlight.name}</h4>
            <div className="flight-summary">
              <p>🛫 {selectedFlight.origin} → 🛬 {selectedFlight.destination}</p>
              <p>✈️ {selectedFlight.airline} - {selectedFlight.flightNumber}</p>
              <p>💰 قیمت پایه: {selectedFlight.price.toLocaleString()} تومان</p>
              <p>⏱️ مدت زمان: {selectedFlight.duration}</p>
            </div>
            
            {/* انتخاب کلاس پروازی */}
            <div className="class-selection">
              <label>🎫 انتخاب کلاس پروازی:</label>
              <div className="class-buttons">
                {flightClasses.map(cls => (
                  <button
                    key={cls.id}
                    className={`class-btn ${selectedClass === cls.name ? 'selected' : ''}`}
                    onClick={() => setSelectedClass(cls.name)}
                  >
                    {cls.name}
                    <span className="class-price">
                      {calculatePrice(selectedFlight.price, cls.name).toLocaleString()} تومان
                    </span>
                    <small>{cls.features}</small>
                  </button>
                ))}
              </div>
            </div>

            <div className="time-slots-section">
              <label>⏰ انتخاب زمان پرواز:</label>
              <div className="time-slots-grid">
                {availableSchedules.map(slot => (
                  <button
                    key={slot.id}
                    className={`time-slot-btn ${selectedSchedule?.id === slot.id ? 'selected' : ''} ${!slot.isAvailable ? 'unavailable' : ''}`}
                    onClick={() => slot.isAvailable && setSelectedSchedule(slot)}
                    disabled={!slot.isAvailable}
                  >
                    <div>{slot.date}</div>
                    <div>🛫 {slot.departure} → 🛬 {slot.arrival}</div>
                    <div className="available-seats">💺 {slot.availableSeats} صندلی</div>
                    {!slot.isAvailable && <span className="unavailable-label">(پر)</span>}
                  </button>
                ))}
              </div>
            </div>

            <div className="modal-buttons">
              <button className="confirm-btn" onClick={handleBooking} disabled={!selectedSchedule}>
                ✅ تأیید و ثبت رزرو
              </button>
              <button className="cancel-btn-modal" onClick={() => setShowBookingModal(false)}>
                ❌ انصراف
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== مودال ویرایش پروفایل ==================== */}
      {showProfileModal && (
        <div className="modal-overlay" onClick={() => setShowProfileModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h4>✏️ ویرایش پروفایل</h4>
            <form onSubmit={handleProfileUpdate}>
              <div className="profile-image-upload">
                <div className="current-avatar">
                  {customerProfile.profileImage ? (
                    <img src={customerProfile.profileImage} alt="Profile" />
                  ) : (
                    <div className="avatar-placeholder-large">👤</div>
                  )}
                </div>
                <button type="button" className="upload-image-btn" onClick={() => setShowImageUploadModal(true)}>
                  📸 آپلود تصویر پروفایل
                </button>
              </div>
              
              <div className="modal-form">
                <label>نام کامل</label>
                <input type="text" value={customerProfile.name} onChange={(e) => setCustomerProfile({...customerProfile, name: e.target.value})} />
                <label>ایمیل</label>
                <input type="email" value={customerProfile.email} onChange={(e) => setCustomerProfile({...customerProfile, email: e.target.value})} />
                <label>شماره تماس</label>
                <input type="tel" value={customerProfile.phone} onChange={(e) => setCustomerProfile({...customerProfile, phone: e.target.value})} />
                <label>کد ملی</label>
                <input type="text" value={customerProfile.nationalCode} onChange={(e) => setCustomerProfile({...customerProfile, nationalCode: e.target.value})} />
                <label>تاریخ تولد</label>
                <input type="date" value={customerProfile.birthDate} onChange={(e) => setCustomerProfile({...customerProfile, birthDate: e.target.value})} />
                <label>جنسیت</label>
                <select value={customerProfile.gender} onChange={(e) => setCustomerProfile({...customerProfile, gender: e.target.value})}>
                  <option value="مرد">مرد</option>
                  <option value="زن">زن</option>
                </select>
                
              </div>
              
              <div className="modal-buttons">
                <button type="submit" className="save-btn">💾 ذخیره تغییرات</button>
                <button type="button" className="cancel-btn-modal" onClick={() => setShowProfileModal(false)}>❌ انصراف</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==================== مودال آپلود تصویر ==================== */}
      {showImageUploadModal && (
        <div className="modal-overlay" onClick={() => setShowImageUploadModal(false)}>
          <div className="modal-content small" onClick={(e) => e.stopPropagation()}>
            <h4>📸 آپلود تصویر پروفایل</h4>
            <input type="file" accept="image/*" onChange={handleImageUpload} />
            <div className="modal-buttons">
              <button className="cancel-btn-modal" onClick={() => setShowImageUploadModal(false)}>انصراف</button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== مودال ثبت نظر ==================== */}
      {/* ==================== مودال ثبت نظر جدید ==================== */}
{showAddReviewModal && (
  <div className="modal-overlay" onClick={() => setShowAddReviewModal(false)}>
    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
      <h4>✍️ ثبت نظر جدید</h4>
      <div className="modal-form">
        <label>✈️ نام پرواز</label>
        <input 
          type="text" 
          placeholder="مثال: پرواز تهران - مشهد"
          value={newReviewData.flightName}
          onChange={(e) => setNewReviewData({...newReviewData, flightName: e.target.value})}
        />
        
        <label>⭐ امتیاز شما</label>
        <div className="rating-select">
          {[1, 2, 3, 4, 5].map(star => (
            <button
              key={star}
              type="button"
              className={`star-btn ${newReviewData.rating >= star ? 'active' : ''}`}
              onClick={() => setNewReviewData({...newReviewData, rating: star})}
            >
              ⭐
            </button>
          ))}
          <span className="rating-text">{newReviewData.rating} از 5</span>
        </div>
        
        <label>📝 نظر شما</label>
        <textarea
          rows="4"
          placeholder="تجربه خود را از این پرواز بنویسید..."
          value={newReviewData.comment}
          onChange={(e) => setNewReviewData({...newReviewData, comment: e.target.value})}
        />
        
        <div className="modal-buttons">
          <button className="save-btn" onClick={handleAddNewReview}>📝 ثبت نظر</button>
          <button className="cancel-btn-modal" onClick={() => setShowAddReviewModal(false)}>❌ انصراف</button>
        </div>
      </div>
    </div>
  </div>
)}

       {/* ==================== درگاه پرداخت ==================== */}
<PaymentGateway
  booking={selectedBookingForPayment}
  isOpen={showPaymentGateway}
  onPaymentSuccess={handlePaymentSuccess}
  onPaymentCancel={() => {
    setShowPaymentGateway(false);
    setSelectedBookingForPayment(null);
  }}
  onClose={() => {
    setShowPaymentGateway(false);
    setSelectedBookingForPayment(null);
  }}
/>
    </div>
  );
};

export default CustomerDashboard;