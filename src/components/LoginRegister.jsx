// components/LoginRegister.jsx
import { useState } from "react";
import "../styles/LoginRegister.css";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function LoginRegister() {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // State برای نمایش/مخفی کردن رمز عبور
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // فیلدهای ثبت‌نام
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [nationalCode, setNationalCode] = useState("");
  const [birthDate, setBirthDate] = useState("");
  const [gender, setGender] = useState("مرد");
  
  // فیلدهای ثبت‌نام ارائه‌دهنده
  const [companyName, setCompanyName] = useState("");
  const [companyCode, setCompanyCode] = useState("");
  const [fleetSize, setFleetSize] = useState(0);
  const [routes, setRoutes] = useState(0);
  const [contactPerson, setContactPerson] = useState("");
  
  const { login, registerCustomer, registerProvider } = useAuth();
  const navigate = useNavigate();

  // نوع ثبت‌نام: customer یا provider
  const [registerType, setRegisterType] = useState("customer");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    if (isLogin) {
      // ---------- ورود ----------
      const result = login(username, password);
      console.log('Login result:', result);
      
      if (result.success) {
        // هدایت بر اساس نقش کاربر
        switch(result.role) {
          case "admin":
            navigate("/admin-dashboard");
            break;
          case "provider":
            navigate("/provider-dashboard");
            break;
          case "customer":
            navigate("/customer-dashboard");
            break;
          default:
            navigate("/");
        }
      } else {
        setError(result.message || "نام کاربری یا رمز عبور اشتباه است.");
      }
    } else {
      // ---------- ثبت‌نام ----------
      if (password !== confirmPassword) {
        setError("رمز عبور و تکرار آن مطابقت ندارند.");
        setLoading(false);
        return;
      }
      
      if (registerType === "customer") {
        // ثبت‌نام مشتری (مسافر)
        if (!fullName || !username || !password || !email || !phone || !nationalCode) {
          setError("لطفاً تمام فیلدهای ضروری را پر کنید.");
          setLoading(false);
          return;
        }
        
        const result = registerCustomer({
          name: fullName,
          username: username,
          password: password,
          email: email,
          phone: phone,
          nationalCode: nationalCode,
          birthDate: birthDate,
          gender: gender
        });
        
        console.log('Customer register result:', result);
        
        if (result.success) {
          alert(result.message);
          setIsLogin(true);
          resetForm();
          setUsername(username);
          setPassword(password);
        } else {
          setError(result.message);
        }
      } else {
        // ثبت‌نام ارائه‌دهنده (شرکت هواپیمایی)
        if (!fullName || !username || !password || !email || !phone || !companyName) {
          setError("لطفاً تمام فیلدهای ضروری را پر کنید.");
          setLoading(false);
          return;
        }
        
        const result = registerProvider({
          name: fullName,
          username: username,
          password: password,
          email: email,
          phone: phone,
          companyName: companyName,
          code: companyCode,
          fleetSize: fleetSize,
          routes: routes,
          contactPerson: contactPerson || fullName
        });
        
        console.log('Provider register result:', result);
        
        if (result.success) {
          alert(result.message);
          setIsLogin(true);
          resetForm();
          setUsername(username);
          setPassword(password);
        } else {
          setError(result.message);
        }
      }
    }
    
    setLoading(false);
  };

  const resetForm = () => {
    setUsername("");
    setPassword("");
    setConfirmPassword("");
    setFullName("");
    setEmail("");
    setPhone("");
    setNationalCode("");
    setBirthDate("");
    setGender("مرد");
    setCompanyName("");
    setCompanyCode("");
    setFleetSize(0);
    setRoutes(0);
    setContactPerson("");
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  const fillDemoCredentials = (username, password) => {
    setUsername(username);
    setPassword(password);
    setIsLogin(true);
    setError("");
  };

  // تابع برای تغییر نمایش رمز عبور
  const togglePasswordVisibility = (field) => {
    if (field === 'password') {
      setShowPassword(!showPassword);
    } else if (field === 'confirm') {
      setShowConfirmPassword(!showConfirmPassword);
    }
  };

  return (
    <div className="page">
      <div className="auth-card">
        <div className="auth-header">
          <h1 className="titleform">✈️ {isLogin ? "ورود به سیستم" : "ثبت‌نام"}</h1>
          <p className="subtitle">
            {isLogin 
              ? "به پنل مدیریت رزرو هواپیما خوش آمدید" 
              : registerType === "customer" 
                ? "برای رزرو بلیط هواپیما ثبت‌نام کنید" 
                : "ثبت‌نام شرکت هواپیمایی"}
          </p>
        </div>

        {error && <div className="error-message">{error}</div>}

        <form className="form" onSubmit={handleSubmit}>
          {!isLogin && (
            <>
              {/* انتخاب نوع ثبت‌نام */}
              <div className="register-type-selector">
                <button 
                  type="button"
                  className={`type-btn ${registerType === "customer" ? "active" : ""}`}
                  onClick={() => setRegisterType("customer")}
                >
                  👤 مسافر
                </button>
                <button 
                  type="button"
                  className={`type-btn ${registerType === "provider" ? "active" : ""}`}
                  onClick={() => setRegisterType("provider")}
                >
                  🏢 شرکت هواپیمایی
                </button>
              </div>

              {/* فیلدهای مشترک */}
              <div className="form-group">
                <label>نام و نام خانوادگی *</label>
                <input 
                  type="text" 
                  placeholder="مثال: علی رضایی" 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  required
                  disabled={loading}
                />
              </div>
              
              {registerType === "customer" && (
                <>
                  <div className="form-group">
                    <label>کد ملی *</label>
                    <input 
                      type="text" 
                      placeholder="مثال: 1234567890" 
                      value={nationalCode}
                      onChange={(e) => setNationalCode(e.target.value)}
                      required
                      disabled={loading}
                      maxLength="10"
                    />
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label>ایمیل *</label>
                      <input 
                        type="email" 
                        placeholder="example@domain.com" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={loading}
                      />
                    </div>
                    <div className="form-group">
                      <label>شماره تماس *</label>
                      <input 
                        type="tel" 
                        placeholder="مثال: 09123456789" 
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                        disabled={loading}
                      />
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label>تاریخ تولد</label>
                      <input 
                        type="date" 
                        value={birthDate}
                        onChange={(e) => setBirthDate(e.target.value)}
                        disabled={loading}
                      />
                    </div>
                    <div className="form-group">
                      <label>جنسیت</label>
                      <select 
                        value={gender} 
                        onChange={(e) => setGender(e.target.value)}
                        disabled={loading}
                      >
                        <option value="مرد">مرد</option>
                        <option value="زن">زن</option>
                      </select>
                    </div>
                  </div>
                </>
              )}

              {registerType === "provider" && (
                <>
                  <div className="form-group">
                    <label>نام شرکت *</label>
                    <input 
                      type="text" 
                      placeholder="مثال: ایران‌ایر" 
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      required
                      disabled={loading}
                    />
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label>کد شرکت</label>
                      <input 
                        type="text" 
                        placeholder="مثال: IR" 
                        value={companyCode}
                        onChange={(e) => setCompanyCode(e.target.value.toUpperCase())}
                        disabled={loading}
                        maxLength="3"
                      />
                    </div>
                    <div className="form-group">
                      <label>شخص تماس *</label>
                      <input 
                        type="text" 
                        placeholder="نام شخص مسئول" 
                        value={contactPerson}
                        onChange={(e) => setContactPerson(e.target.value)}
                        disabled={loading}
                      />
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label>ایمیل *</label>
                      <input 
                        type="email" 
                        placeholder="info@company.com" 
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={loading}
                      />
                    </div>
                    <div className="form-group">
                      <label>شماره تماس *</label>
                      <input 
                        type="tel" 
                        placeholder="مثال: 021-12345678" 
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        required
                        disabled={loading}
                      />
                    </div>
                  </div>
                  
                  <div className="form-row">
                    <div className="form-group">
                      <label>تعداد هواپیما</label>
                      <input 
                        type="number" 
                        value={fleetSize}
                        onChange={(e) => setFleetSize(parseInt(e.target.value) || 0)}
                        disabled={loading}
                        min="0"
                      />
                    </div>
                    <div className="form-group">
                      <label>مسیرهای فعال</label>
                      <input 
                        type="number" 
                        value={routes}
                        onChange={(e) => setRoutes(parseInt(e.target.value) || 0)}
                        disabled={loading}
                        min="0"
                      />
                    </div>
                  </div>
                </>
              )}
            </>
          )}

          <div className="form-group">
            <label>نام کاربری *</label>
            <input 
              type="text" 
              value={username}
              placeholder="نام کاربری خود را وارد کنید" 
              onChange={(e) => setUsername(e.target.value)}
              required
              disabled={loading}
            />
          </div>
          
          {/* فیلد رمز عبور با دکمه چشم */}
          <div className="form-group password-group">
            <label>رمز عبور *</label>
            <div className="password-input-wrapper">
              <input 
                type={showPassword ? "text" : "password"} 
                placeholder="رمز عبور خود را وارد کنید" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                disabled={loading}
              />
              <button 
                type="button" 
                className="toggle-password-btn"
                onClick={() => togglePasswordVisibility('password')}
                disabled={loading}
              >
                {showPassword ? '👁️' : '👁️‍🗨️'}
              </button>
            </div>
          </div>
          
          {!isLogin && (
            <div className="form-group password-group">
              <label>تکرار رمز عبور *</label>
              <div className="password-input-wrapper">
                <input 
                  type={showConfirmPassword ? "text" : "password"} 
                  placeholder="رمز عبور را مجدداً وارد کنید" 
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  disabled={loading}
                />
                <button 
                  type="button" 
                  className="toggle-password-btn"
                  onClick={() => togglePasswordVisibility('confirm')}
                  disabled={loading}
                >
                  {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
            </div>
          )}

          <button type="submit" disabled={loading} className="btn-inter-exit">
            {loading ? "در حال پردازش..." : (isLogin ? "🚀 ورود" : "✈️ ثبت‌نام")}
          </button>
        </form>

        

        <p className="switch">
          {isLogin ? "حساب کاربری ندارید؟" : "قبلاً ثبت‌نام کرده‌اید؟"}
          <span onClick={() => {
            setIsLogin(!isLogin);
            setError("");
            resetForm();
          }}>
            {isLogin ? " ثبت‌نام کنید" : " وارد شوید"}
          </span>
        </p>
      </div>
    </div>
  );
}