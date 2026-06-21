// context/AuthContext.js
import React, { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const storedUser = localStorage.getItem('airline_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  // ---------- مقداردهی اولیه داده‌ها ----------
  const initializeData = () => {
    // اطلاعات ادمین را در localStorage ذخیره می‌کنیم
    if (!localStorage.getItem('airline_admin')) {
      const adminData = {
        id: 0,
        username: "admin",
        password: "admin123",
        role: "admin",
        name: "مدیر سیستم",
        email: "admin@airline.com",
        phone: "021-00000000",
        permissions: ["all"]
      };
      localStorage.setItem('airline_admin', JSON.stringify(adminData));
    }

    // شرکت‌های هواپیمایی (ارائه‌دهندگان) - با نقش provider
    if (!localStorage.getItem('airline_providers')) {
      const defaultAirlines = [
        { 
          id: 1, 
          username: "iranair", 
          password: "airline123", 
          name: "احمد نوری", 
          companyName: "ایران‌ایر", 
          role: "provider", 
          email: "info@iranair.com", 
          phone: "021-11111111",
          code: "IR",
          status: "active",
          registerDate: "2024-10-01",
          fleetSize: 40,
          routes: 120,
          contactPerson: "احمد نوری",
          totalFlights: 15,
          totalPassengers: 4500,
          revenue: 1250000000
        },
        { 
          id: 2, 
          username: "mahan", 
          password: "airline456", 
          name: "سارا محمدی", 
          companyName: "ماهان‌ایر", 
          role: "provider", 
          email: "info@mahanair.com", 
          phone: "021-22222222",
          code: "MH",
          status: "active",
          registerDate: "2024-11-15",
          fleetSize: 35,
          routes: 95,
          contactPerson: "سارا محمدی",
          totalFlights: 10,
          totalPassengers: 3200,
          revenue: 950000000
        },
        { 
          id: 3, 
          username: "aseman", 
          password: "airline789", 
          name: "رضا کریمی", 
          companyName: "آسمان‌ایر", 
          role: "provider", 
          email: "info@aseman.com", 
          phone: "021-33333333",
          code: "AS",
          status: "inactive",
          registerDate: "2024-09-20",
          fleetSize: 20,
          routes: 60,
          contactPerson: "رضا کریمی",
          totalFlights: 5,
          totalPassengers: 1200,
          revenue: 350000000
        },
      ];
      localStorage.setItem('airline_providers', JSON.stringify(defaultAirlines));
    }

    // مسافران (مشتریان) - با نقش customer
    if (!localStorage.getItem('airline_passengers')) {
      const defaultPassengers = [
        { 
          id: 1, 
          username: "ali_rezaei", 
          password: "pass123", 
          name: "علی رضایی", 
          role: "customer", 
          email: "ali@example.com", 
          phone: "09121112222", 
          nationalCode: "1234567890",
          birthDate: "1985-03-15",
          gender: "مرد",
          status: "active",
          registerDate: "2025-01-15",
          bookingsCount: 3,
          totalSpent: 1200000
        },
        { 
          id: 2, 
          username: "sara_mohammadi", 
          password: "pass456", 
          name: "سارا محمدی", 
          role: "customer", 
          email: "sara@example.com", 
          phone: "09123334444",
          nationalCode: "0987654321",
          birthDate: "1990-07-20",
          gender: "زن",
          status: "active",
          registerDate: "2025-02-20",
          bookingsCount: 2,
          totalSpent: 850000
        },
        { 
          id: 3, 
          username: "reza_karimi", 
          password: "pass789", 
          name: "رضا کریمی", 
          role: "customer", 
          email: "reza@example.com", 
          phone: "09125556666",
          nationalCode: "1122334455",
          birthDate: "1978-11-05",
          gender: "مرد",
          status: "inactive",
          registerDate: "2025-01-10",
          bookingsCount: 1,
          totalSpent: 450000
        },
      ];
      localStorage.setItem('airline_passengers', JSON.stringify(defaultPassengers));
    }
  };

  // اجرای مقداردهی اولیه
  useEffect(() => {
    initializeData();
  }, []);

  // ---------- توابع کمکی ----------
  const getAirlines = () => {
    return JSON.parse(localStorage.getItem('airline_providers') || '[]');
  };

  const getPassengers = () => {
    return JSON.parse(localStorage.getItem('airline_passengers') || '[]');
  };

  const getAdmin = () => {
    return JSON.parse(localStorage.getItem('airline_admin') || 'null');
  };

  const saveAirlines = (airlines) => {
    localStorage.setItem('airline_providers', JSON.stringify(airlines));
  };

  const savePassengers = (passengers) => {
    localStorage.setItem('airline_passengers', JSON.stringify(passengers));
  };

  const saveAdmin = (admin) => {
    localStorage.setItem('airline_admin', JSON.stringify(admin));
  };

  // ---------- توابع لاگین ----------
  const loginAdmin = (username, password) => {
    const adminData = getAdmin();
    console.log('Admin data from localStorage:', adminData);
    
    if (adminData && adminData.username === username && adminData.password === password) {
      const { password: _, ...userData } = adminData;
      setUser(userData);
      localStorage.setItem('airline_user', JSON.stringify(userData));
      return { success: true, role: "admin", data: userData };
    }
    return { success: false, message: "نام کاربری یا رمز عبور اشتباه است." };
  };

  // لاگین ارائه‌دهنده (شرکت هواپیمایی) - نقش provider
  const loginProvider = (username, password) => {
    const airlines = getAirlines();
    console.log('All providers:', airlines);
    
    const airline = airlines.find(a => 
      a.username === username && 
      a.password === password && 
      a.status === "active"
    );
    
    console.log('Found provider:', airline);
    
    if (airline) {
      const { password: _, ...userData } = airline;
      setUser(userData);
      localStorage.setItem('airline_user', JSON.stringify(userData));
      return { success: true, role: "provider", data: userData };
    }
    return { success: false, message: "نام کاربری یا رمز عبور اشتباه است یا حساب کاربری غیرفعال است." };
  };

  // لاگین مسافر (مشتری) - نقش customer
  const loginCustomer = (username, password) => {
    const passengers = getPassengers();
    console.log('All customers:', passengers);
    
    const passenger = passengers.find(p => 
      p.username === username && 
      p.password === password && 
      p.status === "active"
    );
    
    console.log('Found customer:', passenger);
    
    if (passenger) {
      const { password: _, ...userData } = passenger;
      setUser(userData);
      localStorage.setItem('airline_user', JSON.stringify(userData));
      return { success: true, role: "customer", data: userData };
    }
    return { success: false, message: "نام کاربری یا رمز عبور اشتباه است یا حساب کاربری غیرفعال است." };
  };

  // لاگین عمومی
  const login = (username, password) => {
    console.log('Attempting login for:', username);
    
    // 1. بررسی ادمین
    const adminResult = loginAdmin(username, password);
    if (adminResult.success) {
      return adminResult;
    }
    
    // 2. بررسی ارائه‌دهنده (شرکت هواپیمایی)
    const providerResult = loginProvider(username, password);
    if (providerResult.success) {
      return providerResult;
    }
    
    // 3. بررسی مشتری (مسافر)
    const customerResult = loginCustomer(username, password);
    if (customerResult.success) {
      return customerResult;
    }
    
    console.log('No user found');
    return { success: false, message: "نام کاربری یا رمز عبور اشتباه است." };
  };

  // ---------- توابع ثبت‌نام ----------
  // ثبت‌نام مسافر (مشتری)
  const registerCustomer = (userData) => {
    const passengers = getPassengers();
    
    const existingUser = passengers.find(p => p.username === userData.username);
    if (existingUser) {
      return { success: false, message: "این نام کاربری قبلاً ثبت شده است." };
    }

    const newPassenger = {
      id: Date.now(),
      username: userData.username,
      password: userData.password,
      name: userData.name,
      role: "customer",
      email: userData.email,
      phone: userData.phone,
      nationalCode: userData.nationalCode,
      birthDate: userData.birthDate || new Date().toISOString().slice(0, 10),
      gender: userData.gender || "مرد",
      status: "active",
      registerDate: new Date().toISOString().slice(0, 10),
      bookingsCount: 0,
      totalSpent: 0
    };
    
    passengers.push(newPassenger);
    savePassengers(passengers);
    
    return { success: true, message: "ثبت‌نام با موفقیت انجام شد. اکنون می‌توانید وارد شوید." };
  };

  // ثبت‌نام شرکت هواپیمایی (ارائه‌دهنده)
  const registerProvider = (userData) => {
    console.log('Registering provider with data:', userData);
    
    const airlines = getAirlines();
    
    const existingUser = airlines.find(a => a.username === userData.username);
    if (existingUser) {
      return { success: false, message: "این نام کاربری قبلاً ثبت شده است." };
    }

    const newAirline = {
      id: Date.now(),
      username: userData.username,
      password: userData.password,
      name: userData.name,
      companyName: userData.companyName,
      role: "provider",
      email: userData.email,
      phone: userData.phone,
      code: userData.code || userData.companyName.substring(0, 2).toUpperCase(),
      status: "active",
      registerDate: new Date().toISOString().slice(0, 10),
      fleetSize: userData.fleetSize || 0,
      routes: userData.routes || 0,
      contactPerson: userData.contactPerson || userData.name,
      totalFlights: 0,
      totalPassengers: 0,
      revenue: 0
    };
    
    console.log('New provider to save:', newAirline);
    
    airlines.push(newAirline);
    saveAirlines(airlines);
    
    return { success: true, message: "ثبت‌نام شرکت هواپیمایی با موفقیت انجام شد. اکنون می‌توانید وارد شوید." };
  };

  // ---------- توابع مدیریت توسط ادمین ----------
  const addCustomerByAdmin = (userData) => {
    const passengers = getPassengers();
    
    const existingUser = passengers.find(p => p.username === userData.username);
    if (existingUser) {
      return { success: false, message: "این نام کاربری قبلاً ثبت شده است." };
    }

    const newPassenger = {
      id: Date.now(),
      username: userData.username,
      password: userData.password,
      name: userData.name,
      role: "customer",
      email: userData.email,
      phone: userData.phone,
      nationalCode: userData.nationalCode,
      birthDate: userData.birthDate || new Date().toISOString().slice(0, 10),
      gender: userData.gender || "مرد",
      status: userData.status || "active",
      registerDate: new Date().toISOString().slice(0, 10),
      bookingsCount: 0,
      totalSpent: 0
    };
    
    passengers.push(newPassenger);
    savePassengers(passengers);
    
    return { success: true, message: "مسافر با موفقیت اضافه شد." };
  };

  const addProviderByAdmin = (userData) => {
    const airlines = getAirlines();
    
    const existingUser = airlines.find(a => a.username === userData.username);
    if (existingUser) {
      return { success: false, message: "این نام کاربری قبلاً ثبت شده است." };
    }

    const newAirline = {
      id: Date.now(),
      username: userData.username,
      password: userData.password,
      name: userData.name,
      companyName: userData.companyName || userData.name,
      role: "provider",
      email: userData.email,
      phone: userData.phone,
      code: userData.code || userData.companyName?.substring(0, 2).toUpperCase() || 'XX',
      status: userData.status || "active",
      registerDate: new Date().toISOString().slice(0, 10),
      fleetSize: userData.fleetSize || 0,
      routes: userData.routes || 0,
      contactPerson: userData.contactPerson || userData.name,
      totalFlights: 0,
      totalPassengers: 0,
      revenue: 0
    };
    
    airlines.push(newAirline);
    saveAirlines(airlines);
    
    return { success: true, message: "شرکت هواپیمایی با موفقیت اضافه شد." };
  };

  const updateUser = (updatedData) => {
    if (!user) return;
    
    const newUserData = { ...user, ...updatedData };
    setUser(newUserData);
    localStorage.setItem('airline_user', JSON.stringify(newUserData));
    
    if (user.role === 'customer') {
      const passengers = getPassengers();
      const index = passengers.findIndex(p => p.id === user.id);
      if (index !== -1) {
        passengers[index] = { ...passengers[index], ...updatedData };
        savePassengers(passengers);
      }
    } else if (user.role === 'provider') {
      const airlines = getAirlines();
      const index = airlines.findIndex(a => a.id === user.id);
      if (index !== -1) {
        airlines[index] = { ...airlines[index], ...updatedData };
        saveAirlines(airlines);
      }
    } else if (user.role === 'admin') {
      // به‌روزرسانی اطلاعات ادمین در localStorage
      const adminData = getAdmin();
      if (adminData) {
        const updatedAdmin = { ...adminData, ...updatedData };
        saveAdmin(updatedAdmin);
        console.log('Admin password updated:', updatedAdmin);
      }
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('airline_user');
  };

  const syncUsers = () => {
    return {
      passengers: getPassengers(),
      airlines: getAirlines()
    };
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      registerCustomer, 
      registerProvider,
      addCustomerByAdmin,
      addProviderByAdmin,
      logout, 
      loading,
      updateUser,
      getAirlines,
      getPassengers,
      saveAirlines,
      savePassengers,
      syncUsers
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};