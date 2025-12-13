import React, { useState, useEffect } from "react";
import "./Profile.css";


const Profile = ({ setProfileActive }) => {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [isLoginMode, setIsLoginMode] = useState(false);
    const [userInfo, setUserInfo] = useState({
        name: "",
        email: "",
        phone: "",
        address: "",
        memberSince: new Date().getFullYear().toString()
    });
    const [loginForm, setLoginForm] = useState({
        name: "",
        email: "",
        phone: "",
        address: ""
    });
    const [errors, setErrors] = useState({
        email: "",
        phone: ""
    });

    useEffect(() => {
        const savedProfile = localStorage.getItem('userProfile');
        if (savedProfile) {
            const profileData = JSON.parse(savedProfile);
            setUserInfo(profileData);
            setIsLoggedIn(true);
        }
    }, []);

    // Валидация email
    const validateEmail = (email) => {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    };

    // Валидация телефона (российский формат)
    const validatePhone = (phone) => {
        const phoneRegex = /^(\+7|7|8)?[\s\-]?\(?[489][0-9]{2}\)?[\s\-]?[0-9]{3}[\s\-]?[0-9]{2}[\s\-]?[0-9]{2}$/;
        return phoneRegex.test(phone.replace(/\s/g, ''));
    };

    // Форматирование телефона
    const formatPhone = (phone) => {
        const numbers = phone.replace(/\D/g, '');
        if (numbers.length === 11) {
            return `+7 (${numbers.substring(1, 4)}) ${numbers.substring(4, 7)}-${numbers.substring(7, 9)}-${numbers.substring(9, 11)}`;
        }
        return phone;
    };

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setLoginForm(prev => ({
            ...prev,
            [name]: value
        }));

        // Валидация в реальном времени
        if (name === 'email') {
            if (value && !validateEmail(value)) {
                setErrors(prev => ({ ...prev, email: "Введите корректный email" }));
            } else {
                setErrors(prev => ({ ...prev, email: "" }));
            }
        }

        if (name === 'phone') {
            // Автоматическое форматирование
            let formattedValue = value;
            if (value.replace(/\D/g, '').length <= 11) {
                formattedValue = formatPhone(value);
            }
            
            if (formattedValue !== value) {
                e.target.value = formattedValue;
                setLoginForm(prev => ({
                    ...prev,
                    phone: formattedValue
                }));
            }

            if (value && !validatePhone(value)) {
                setErrors(prev => ({ ...prev, phone: "Введите корректный номер телефона" }));
            } else {
                setErrors(prev => ({ ...prev, phone: "" }));
            }
        }
    };

    const validateForm = () => {
        const newErrors = {};
        
        if (!loginForm.name.trim()) {
            newErrors.name = "Имя обязательно";
        }
        
        if (!loginForm.email.trim()) {
            newErrors.email = "Email обязателен";
        } else if (!validateEmail(loginForm.email)) {
            newErrors.email = "Введите корректный email";
        }
        
        if (!loginForm.phone.trim()) {
            newErrors.phone = "Телефон обязателен";
        } else if (!validatePhone(loginForm.phone)) {
            newErrors.phone = "Введите корректный номер телефона";
        }
        
        if (!loginForm.address.trim()) {
            newErrors.address = "Город обязателен";
        }
        
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleLogin = () => {
        if (validateForm()) {
            const newUserInfo = {
                ...loginForm,
                memberSince: new Date().getFullYear().toString()
            };
            
            setUserInfo(newUserInfo);
            setIsLoggedIn(true);
            setIsLoginMode(false);
            setErrors({ email: "", phone: "" });
            
            // Сохраняем в localStorage
            localStorage.setItem('userProfile', JSON.stringify(newUserInfo));
        }
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
        setUserInfo({
            name: "",
            email: "",
            phone: "",
            address: "",
            memberSince: new Date().getFullYear().toString()
        });
        setErrors({ email: "", phone: "" });
        localStorage.removeItem('userProfile');
    };

    const handleEditProfile = () => {
        setIsLoginMode(true);
        setLoginForm({
            name: userInfo.name,
            email: userInfo.email,
            phone: userInfo.phone,
            address: userInfo.address
        });
        setErrors({ email: "", phone: "" });
    };

    const handleSaveProfile = () => {
        if (validateForm()) {
            const updatedUserInfo = {
                ...loginForm,
                memberSince: userInfo.memberSince
            };
            
            setUserInfo(updatedUserInfo);
            setIsLoginMode(false);
            setErrors({ email: "", phone: "" });
            
            localStorage.setItem('userProfile', JSON.stringify(updatedUserInfo));
        }
    };

    const handleCancel = () => {
        setIsLoginMode(false);
        setErrors({ email: "", phone: "" });
    };

    return (
        <div className="profile-overlay">
            <div className="profile-header">
                <h2>{isLoggedIn ? "Мой профиль" : "Вход в аккаунт"}</h2>
                <button className="close-btn" onClick={() => setProfileActive(false)}>
                    ✕
                </button>
            </div>

            <div className="profile-content">
                {!isLoggedIn ? (
                    // Форма входа/регистрации
                    <div className="login-form">
                        <div className="login-avatar">
                            <div className="avatar-circle">
                            </div>
                        </div>
                        
                        <div className="form-group">
                            <label htmlFor="name">Имя *</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={loginForm.name}
                                onChange={handleInputChange}
                                placeholder="Введите ваше имя"
                                className={errors.name ? "error" : ""}
                            />
                            {errors.name && <span className="error-message">{errors.name}</span>}
                        </div>
                        
                        <div className="form-group">
                            <label htmlFor="email">Email *</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={loginForm.email}
                                onChange={handleInputChange}
                                placeholder="example@mail.ru"
                                className={errors.email ? "error" : ""}
                            />
                            {errors.email && <span className="error-message">{errors.email}</span>}
                        </div>
                        
                        <div className="form-group">
                            <label htmlFor="phone">Телефон *</label>
                            <input
                                type="tel"
                                id="phone"
                                name="phone"
                                value={loginForm.phone}
                                onChange={handleInputChange}
                                placeholder="+7 (___) ___-__-__"
                                className={errors.phone ? "error" : ""}
                            />
                            {errors.phone && <span className="error-message">{errors.phone}</span>}
                        </div>
                        
                        <div className="form-group">
                            <label htmlFor="address">Город *</label>
                            <input
                                type="text"
                                id="address"
                                name="address"
                                value={loginForm.address}
                                onChange={handleInputChange}
                                placeholder="Введите ваш город"
                                className={errors.address ? "error" : ""}
                            />
                            {errors.address && <span className="error-message">{errors.address}</span>}
                        </div>
                        
                        <div className="login-actions">
                            <button className="profile-btn login-btn" onClick={handleLogin}>
                                Войти в аккаунт
                            </button>
                            <p className="login-note">
                                Нажимая "Войти в аккаунт", вы соглашаетесь с обработкой персональных данных
                            </p>
                        </div>
                    </div>
                ) : isLoginMode ? (
                    // Форма редактирования профиля
                    <div className="edit-profile-form">
                        <div className="edit-avatar">
                            <div className="avatar-circle">
                                {userInfo.name.charAt(0) || "👤"}
                            </div>
                        </div>
                        
                        <div className="form-group">
                            <label htmlFor="edit-name">Имя *</label>
                            <input
                                type="text"
                                id="edit-name"
                                name="name"
                                value={loginForm.name}
                                onChange={handleInputChange}
                                placeholder="Введите ваше имя"
                                className={errors.name ? "error" : ""}
                            />
                            {errors.name && <span className="error-message">{errors.name}</span>}
                        </div>
                        
                        <div className="form-group">
                            <label htmlFor="edit-email">Email *</label>
                            <input
                                type="email"
                                id="edit-email"
                                name="email"
                                value={loginForm.email}
                                onChange={handleInputChange}
                                placeholder="example@mail.ru"
                                className={errors.email ? "error" : ""}
                            />
                            {errors.email && <span className="error-message">{errors.email}</span>}
                        </div>
                        
                        <div className="form-group">
                            <label htmlFor="edit-phone">Телефон *</label>
                            <input
                                type="tel"
                                id="edit-phone"
                                name="phone"
                                value={loginForm.phone}
                                onChange={handleInputChange}
                                placeholder="+7 (___) ___-__-__"
                                className={errors.phone ? "error" : ""}
                            />
                            {errors.phone && <span className="error-message">{errors.phone}</span>}
                        </div>
                        
                        <div className="form-group">
                            <label htmlFor="edit-address">Город *</label>
                            <input
                                type="text"
                                id="edit-address"
                                name="address"
                                value={loginForm.address}
                                onChange={handleInputChange}
                                placeholder="Введите ваш город"
                                className={errors.address ? "error" : ""}
                            />
                            {errors.address && <span className="error-message">{errors.address}</span>}
                        </div>
                        
                        <div className="edit-actions">
                            <button className="profile-btn save-btn" onClick={handleSaveProfile}>
                                Сохранить изменения
                            </button>
                            <button 
                                className="profile-btn cancel-btn" 
                                onClick={handleCancel}
                            >
                                Отмена
                            </button>
                        </div>
                    </div>
                ) : (
                    // Просмотр профиля
                    <div className="profile-view">
                        <div className="profile-info">
                            <div className="profile-avatar">
                                <div className="avatar-circle">
                                    {userInfo.name.charAt(0)}
                                </div>
                            </div>

                            <div className="profile-details">
                                <h3>{userInfo.name}</h3>
                                <p className="profile-email">{userInfo.email}</p>
                                <p className="profile-phone">{userInfo.phone}</p>
                                <p className="profile-address">{userInfo.address}</p>

                                <div className="profile-stats">
                                    <div className="stat-item">
                                        <span className="stat-value">{userInfo.memberSince}</span>
                                        <span className="stat-label">Год регистрации</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="profile-actions">
                            <button className="profile-btn edit-profile" onClick={handleEditProfile}>
                                Редактировать профиль
                            </button>
                            <button className="profile-btn logout" onClick={handleLogout}>
                                Выйти из аккаунта
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Profile;