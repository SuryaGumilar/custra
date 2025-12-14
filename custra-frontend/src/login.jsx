import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import bgImage from './assets/login3.png';
import { login } from "./network-data";


export default function Login({ onLoginSuccess, authedUser }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    if (authedUser) navigate("/home");
  }, [authedUser, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage(""); // Reset error message
    
    try {
      const { error, data } = await login({ username, password });
      
      if (error) {
        setErrorMessage("Username atau password salah!");
      } else if (data) {
        onLoginSuccess(data); 
        setTimeout(() => {
          navigate("/home");
        }, 100);
      }
    } catch (err) {
      console.error("Login error:", err);
      setErrorMessage("Terjadi kesalahan saat login. Silakan coba lagi.");
    }
  };

  return (
    <>
      <style>{`
        *{
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Montserrat', sans-serif;
        }

        h1{
            color: black;
            margin-bottom:40px;
            position: relative;
            font-size: 32px;
        }

        h1::after {
            content: '';
            position: absolute;
            bottom: -10px;
            left: 50%;
            transform: translateX(-50%);
            width: 60px;
            height: 3px;
            background: linear-gradient(90deg, #74b9ff, #328eeaff);
            border-radius: 2px;
        }

        body{
            display: flex;
            align-items: center;
            justify-content: center;
            flex-direction: column;
            height: 100vh;
            background: linear-gradient(180deg, #2e59a8ff, #6EC0FF);
        }

        .container{
            background-color: white;
            border-radius: 30px;
            box-shadow: 0 5px 15px rgba(0, 0, 0, 0.35);
            position: relative;
            overflow: hidden;
            width: 768px;
            max-width: 100%;
            min-height: 480px;
        }

        .container p{
            font-size: 14px;
            line-height: 20px;
            letter-spacing: 0.3px;
            margin: 20px 0;
        }

        .container span{
            font-size: 12px;
        }

        .container a{
            color: #333;
            font-size: 13px;
            text-decoration: none;
            margin: 15px 0 10px;
        }

        .container button{
            background: linear-gradient(135deg, #74b9ff, #5da8f5);
            color: #fff;
            font-size: 12px;
            padding: 12px 60px;
            border: 1px solid transparent;
            border-radius: 8px;
            font-weight: 600;
            letter-spacing: 0.5px;
            text-transform: uppercase;
            margin-top: 10px;
            cursor: pointer;
            margin-top: 20px;
            margin-bottom: 30px;
            box-shadow: 0 8px 15px rgba(116, 185, 255, 0.3);
            transition: all 0.3s ease;
            position: relative;
            overflow: hidden;
        }

        .container button::before {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            width: 0;
            height: 0;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: translate(-50%, -50%);
            transition: width 0.6s, height 0.6s;
        }

        .container button:hover::before {
            width: 300px;
            height: 300px;
        }

        .container button:hover {
            background: linear-gradient(135deg, #328eeaff, #2578d4);
            box-shadow: 0 12px 24px rgba(50, 142, 234, 0.4);
            transform: translateY(-2px);
        }

        .container button:active {
            transform: translateY(0);
            box-shadow: 0 6px 12px rgba(50, 142, 234, 0.3);
        }

        .container button.hidden{
            background-color: transparent;
            border-color: #fff;
        }

        .container form{
            background: white;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-direction: column;
            padding: 0 40px;
            height: 100%;
        }

        .container input{
            background-color: #eee;
            border: 2px solid transparent;
            margin: 12px 0;
            padding: 10px 15px;
            font-size: 13px;
            border-radius: 8px;
            width: 100%;
            outline: none;
            color:black;
            transition: all 0.3s ease;
        }

        .container input:focus{
            background-color: #fff;
            border-color: #74b9ff;
            box-shadow: 0 0 0 3px rgba(116, 185, 255, 0.1);
            transform: translateY(-2px);
        }

        .error-message{
            background: linear-gradient(135deg, #ff6b6b, #ee5a6f);
            color: white;
            padding: 12px 20px;
            border-radius: 8px;
            font-size: 13px;
            margin-top: 10px;
            text-align: center;
            animation: slideDown 0.4s ease, shake 0.5s ease;
            box-shadow: 0 4px 12px rgba(255, 107, 107, 0.3);
            font-weight: 500;
            position: relative;
            overflow: hidden;
        }

        .error-message::before {
            content: '⚠';
            margin-right: 8px;
            font-size: 16px;
        }

        .error-message::after {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent);
            animation: shimmer 2s infinite;
        }

        @keyframes slideDown {
            from {
                opacity: 0;
                transform: translateY(-10px);
            }
            to {
                opacity: 1;
                transform: translateY(0);
            }
        }

        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-5px); }
            75% { transform: translateX(5px); }
        }

        @keyframes shimmer {
            0% { left: -100%; }
            100% { left: 100%; }
        }

        .form-container{
            position: absolute;
            top: 0;
            height: 100%;
            transition: all 0.6s ease-in-out;
        }

        .sign-in{
            left: 0;
            width: 50%;
            z-index: 2;
        }

        .container.active .sign-in{
            transform: translateX(100%);
        }

        .sign-up{
            left: 0;
            width: 50%;
            opacity: 0;
            z-index: 1;
        }

        .toggle-container{
            position: absolute;
            top: 0;
            left: 50%;
            width: 50%;
            height: 100%;
            overflow: hidden;
            transition: all 0.6s ease-in-out;
            border-radius: 150px 0 0 100px;
            z-index: 1000;
        }

        .toggle{
            background-image: url(${bgImage});
            background-size: contain;
            background-position: center right;
            background-repeat: no-repeat;
            height: 100%;
            color: #fff;
            position: relative;
            left: -100%;
            width: 200%;
            transform: translateX(0);
            transition: all 0.6s ease-in-out;
        }
        .toggle-panel{
            position: absolute;
            width: 50%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            flex-direction: column;
            padding: 0 30px;
            text-align: center;
            top: 0;
            transform: translateX(0);
            transition: all 0.6s ease-in-out;
        }
      `}</style>
      <div className="container">    
        <div className="form-container sign-in">
          <form onSubmit={handleSubmit}>
            <h1>Sign In</h1>
            <input 
              type="text" 
              placeholder="username" 
              value={username} 
              onChange={(e) => setUsername(e.target.value)} 
              required
            />
            <input 
              type="password" 
              placeholder="Password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              required
            />
            {errorMessage && (
              <div className="error-message">
                {errorMessage}
              </div>
            )}
            <button type="submit">Sign In</button>
          </form>
        </div>
        <div className="toggle-container">
          <div className="toggle"> 
          </div>
        </div>
      </div>
    </>
  );
}