import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { registerUser } from "../../features/authSlice";
import { useNavigate, Link } from "react-router-dom";


function Register() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { loading, error } = useSelector((state) => {
    return state.auth;
  });

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [avatar , setAvatar] = useState("")

  const handleRegister = async () => {
    const result = await dispatch(
      registerUser({ firstName, lastName, email, password , avatar }))
      if(registerUser.fulfilled.match(result)){
        navigate("/home")
      }
    
  };
  return (
    <div className="form">
      <h1>Регистрация</h1>
      <label>Имя: </label>
      <input
        placeholder="имя"
        value={firstName}
        onChange={(event) => setFirstName(event.target.value)}
      />
      <label>Фамилия: </label>
      <input
        placeholder="Фамилия"
        value={lastName}
        onChange={(event) => setLastName(event.target.value)}
      />
      <label>Email: </label>
      <input
        placeholder="Почта"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
      />
      <label>Password: </label>
      <input
        placeholder="Пароль"
        value={password}
        onChange={(event) => setPassword(event.target.value)}
      />
      {error && <p>{error}</p>}

      <button disabled={loading} onClick={() => handleRegister()}>{loading ? " Загрузка..." : "Зарегистрироваться"}</button>
    </div>
  );
}

export default Register;
