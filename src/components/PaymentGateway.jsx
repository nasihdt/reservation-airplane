// components/PaymentGateway.jsx
import React, { useState, useEffect } from 'react';
import '../styles/PaymentGateway.css';

const PaymentGateway = ({ 
  booking, 
  onPaymentSuccess, 
  onPaymentCancel,
  isOpen,
  onClose 
}) => {
  const [paymentStatus, setPaymentStatus] = useState('idle'); // idle, processing, success, failed
  const [paymentTime, setPaymentTime] = useState(null);
  const [cardNumber, setCardNumber] = useState('');
  const [expiryDate, setExpiryDate] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [error, setError] = useState('');
  const [countdown, setCountdown] = useState(60);

  // بررسی اینکه آیا پرداخت قبلاً انجام شده است
  const isAlreadyPaid = booking?.status === 'paid';

  // تایمر برای جلوگیری از پرداخت مجدد
  useEffect(() => {
    let timer;
    if (paymentStatus === 'processing') {
      timer = setInterval(() => {
        setCountdown(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            setPaymentStatus('failed');
            setError('⏱️ زمان پرداخت به پایان رسید. لطفاً مجدداً تلاش کنید.');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [paymentStatus]);

  // اگر قبلاً پرداخت شده باشد، اجازه پرداخت مجدد نمی‌دهیم
  if (isAlreadyPaid) {
    return (
      <div className="payment-gateway-overlay" onClick={onClose}>
        <div className="payment-gateway-modal" onClick={(e) => e.stopPropagation()}>
          <div className="payment-header">
            <h3>💰 درگاه پرداخت</h3>
            <button className="close-btn" onClick={onClose}>✖</button>
          </div>
          <div className="payment-body">
            <div className="already-paid">
              <div className="paid-icon">✅</div>
              <h4>این رزرو قبلاً پرداخت شده است</h4>
              <p>شما نمی‌توانید برای این رزرو مجدداً پرداخت کنید.</p>
              <div className="payment-details">
                <p><strong>تاریخ پرداخت:</strong> {booking?.paymentDate || 'نامشخص'}</p>
                <p><strong>مبلغ پرداخت شده:</strong> {booking?.price?.toLocaleString()} تومان</p>
                <p><strong>شماره پیگیری:</strong> {booking?.transactionId || 'نامشخص'}</p>
              </div>
              <button className="close-payment-btn" onClick={onClose}>بستن</button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // اگر مودال باز نباشد، چیزی نمایش نمی‌دهیم
  if (!isOpen) return null;

  const handleSubmitPayment = (e) => {
    e.preventDefault();
    setError('');

    // اعتبارسنجی کارت
    if (!cardNumber || cardNumber.replace(/\s/g, '').length !== 16) {
      setError('❌ شماره کارت باید ۱۶ رقم باشد.');
      return;
    }
    if (!expiryDate || expiryDate.length !== 5) {
      setError('❌ تاریخ انقضا را به فرمت MM/YY وارد کنید.');
      return;
    }
    if (!cvv || cvv.length < 3 || cvv.length > 4) {
      setError('❌ کد CVV باید ۳ یا ۴ رقم باشد.');
      return;
    }
    if (!cardHolder || cardHolder.length < 3) {
      setError('❌ نام دارنده کارت را وارد کنید.');
      return;
    }

    // شروع پرداخت
    setPaymentStatus('processing');
    setCountdown(60);

    // شبیه‌سازی پرداخت موفق
    setTimeout(() => {
      // 90% شانس موفقیت
      if (Math.random() < 0.9) {
        setPaymentStatus('success');
        setPaymentTime(new Date().toISOString());
        
        // تولید شماره پیگیری
        const transactionId = `TRX-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
        
        // فراخوانی تابع موفقیت
        if (onPaymentSuccess) {
          onPaymentSuccess({
            transactionId,
            paymentDate: new Date().toISOString(),
            amount: booking?.price || 0,
            status: 'paid'
          });
        }
      } else {
        setPaymentStatus('failed');
        setError('❌ پرداخت ناموفق بود. لطفاً مجدداً تلاش کنید.');
      }
    }, 3000);
  };

  const handleClose = () => {
    if (paymentStatus === 'processing') {
      if (window.confirm('آیا از بستن درگاه پرداخت در حین پرداخت اطمینان دارید؟')) {
        setPaymentStatus('idle');
        setError('');
        onClose();
      }
      return;
    }
    setPaymentStatus('idle');
    setError('');
    onClose();
  };

  // محاسبه قیمت نهایی
  const finalPrice = booking?.price || 0;

  return (
    <div className="payment-gateway-overlay" onClick={handleClose}>
      <div className="payment-gateway-modal" onClick={(e) => e.stopPropagation()}>
        <div className="payment-header">
          <h3>💰 درگاه پرداخت</h3>
          <button className="close-btn" onClick={handleClose} disabled={paymentStatus === 'processing'}>
            ✖
          </button>
        </div>

        <div className="payment-body">
          {/* خلاصه پرداخت */}
          <div className="payment-summary">
            <div className="summary-row">
              <span>✈️ پرواز:</span>
              <strong>{booking?.flightName || 'نامشخص'}</strong>
            </div>
            <div className="summary-row">
              <span>📅 تاریخ:</span>
              <strong>{booking?.date || 'نامشخص'}</strong>
            </div>
            <div className="summary-row">
              <span>🎫 کلاس:</span>
              <strong>{booking?.class || 'اقتصادی'}</strong>
            </div>
            <div className="summary-row total">
              <span>💰 مبلغ قابل پرداخت:</span>
              <strong>{finalPrice.toLocaleString()} تومان</strong>
            </div>
          </div>

          {/* وضعیت پرداخت */}
          {paymentStatus === 'processing' && (
            <div className="processing-status">
              <div className="spinner"></div>
              <p>در حال اتصال به درگاه پرداخت...</p>
              <p className="countdown">⏱️ زمان باقی‌مانده: {countdown} ثانیه</p>
              <div className="progress-bar">
                <div 
                  className="progress-fill" 
                  style={{ width: `${((60 - countdown) / 60) * 100}%` }}
                ></div>
              </div>
            </div>
          )}

          {paymentStatus === 'success' && (
            <div className="success-status">
              <div className="success-icon">✅</div>
              <h4>پرداخت با موفقیت انجام شد</h4>
              <p>کد پیگیری: {booking?.transactionId || 'TRX-' + Date.now()}</p>
              <p>تاریخ پرداخت: {new Date(paymentTime).toLocaleString('fa-IR')}</p>
              <div className="payment-details">
                <p><strong>مبلغ پرداخت شده:</strong> {finalPrice.toLocaleString()} تومان</p>
                <p><strong>وضعیت:</strong> <span className="status-paid">پرداخت شده</span></p>
              </div>
              <button className="close-payment-btn" onClick={handleClose}>✔️ تایید و بستن</button>
            </div>
          )}

          {paymentStatus === 'failed' && (
            <div className="failed-status">
              <div className="failed-icon">❌</div>
              <h4>پرداخت ناموفق</h4>
              <p>{error || 'متأسفانه پرداخت با مشکل مواجه شد. لطفاً مجدداً تلاش کنید.'}</p>
              <button className="retry-btn" onClick={() => {
                setPaymentStatus('idle');
                setError('');
                setCardNumber('');
                setExpiryDate('');
                setCvv('');
                setCardHolder('');
              }}>
                🔄 تلاش مجدد
              </button>
              <button className="cancel-payment-btn" onClick={handleClose}>❌ انصراف</button>
            </div>
          )}

          {/* فرم پرداخت */}
          {paymentStatus === 'idle' && (
            <form className="payment-form" onSubmit={handleSubmitPayment}>
              {error && <div className="payment-error">{error}</div>}
              
              <div className="form-group">
                <label>💳 شماره کارت</label>
                <input 
                  type="text" 
                  placeholder="XXXX XXXX XXXX XXXX"
                  value={cardNumber}
                  onChange={(e) => {
                    const value = e.target.value.replace(/\D/g, '');
                    const formatted = value.replace(/(\d{4})/g, '$1 ').trim();
                    setCardNumber(formatted);
                  }}
                  maxLength="19"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group half">
                  <label>📅 تاریخ انقضا</label>
                  <input 
                    type="text" 
                    placeholder="MM/YY"
                    value={expiryDate}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, '');
                      if (value.length <= 4) {
                        const formatted = value.replace(/(\d{2})(\d{2})/, '$1/$2');
                        setExpiryDate(formatted);
                      }
                    }}
                    maxLength="5"
                    required
                  />
                </div>
                <div className="form-group half">
                  <label>🔒 CVV</label>
                  <input 
                    type="password" 
                    placeholder="***"
                    value={cvv}
                    onChange={(e) => {
                      const value = e.target.value.replace(/\D/g, '');
                      setCvv(value);
                    }}
                    maxLength="4"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>👤 نام دارنده کارت</label>
                <input 
                  type="text" 
                  placeholder="نام و نام خانوادگی"
                  value={cardHolder}
                  onChange={(e) => setCardHolder(e.target.value)}
                  required
                />
              </div>

              <div className="payment-secure">
                <span>🔒 اطلاعات شما محافظت شده است</span>
                <span>✅ پرداخت امن</span>
              </div>

              <button type="submit" className="pay-btn">
                💳 پرداخت {finalPrice.toLocaleString()} تومان
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default PaymentGateway;