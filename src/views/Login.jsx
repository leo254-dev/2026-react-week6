import axios from "axios";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import "bootstrap/dist/css/bootstrap.min.css"
import { useNavigate } from "react-router-dom"; 
import Swal from "sweetalert2";
let API_BASE;
const { VITE_BASE_URL } = import.meta.env;
API_BASE = VITE_BASE_URL;
function LoginPage(){
  const navigate = useNavigate();
  const [isAuth, setisAuth] = useState(null);
const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm({
    mode: "onChange",
    defaultValues: {
      username: "",
      password: "",
    },

  })
  const onSubmit = async (formData) => {
  try {
    const response = await axios.post(`${API_BASE}/admin/signin`, formData);
    const { token, expired } = response.data;
    setisAuth({token,expired})
    navigate("/admin/dashboard");
  } catch (error) {
      Swal.fire({
        icon: "error",
        title: `登入失敗${error}`,
      });
      reset();
      navigate("/login");
    }
  };
  useEffect(() => {
    const token = document.cookie.replace(
      /(?:(?:^|.*;\s*)hexToken\s*=\s*([^;]*).*$)|^.*$/,
      "$1"
    );
    if (token) {
      axios.defaults.headers.common.Authorization = token;
      navigate("/admin/dashboard");
      return;
    }
    if (isAuth) {
      const { token, expired } = isAuth;
      
      document.cookie = `hexToken=${token};expires=${new Date(expired)};path=/`;
      axios.defaults.headers.common.Authorization = token;
      Swal.fire({
        timer: 2000,
        title: "登入成功"
      });
      navigate("/admin/dashboard");
    }
  }, [isAuth, navigate]);
  return(
    <>
    <div className="container login">
    <div className="row justify-content-center">
      <h1 className="h3 mb-3 font-weight-normal">請先登入</h1>
      <div className="col-8">
        <form id="form" className="form-signin" onSubmit={handleSubmit(onSubmit)}>
          <div className="form-floating mb-3">
            <input
              type="email"
              className="form-control"
              id="username"
              name="username"
              placeholder="name@example.com"
              autoFocus
              {...register("username", {
                required: "Email欄位為必填",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Email 格式不正確",
                },
              })}
              />
            {errors.username && (
              <p className="text-danger">{errors.username.message}</p>
            )}
            <label htmlFor="username">Email address</label>
          </div>
          <div className="form-floating">
            <input
              type="password"
              className="form-control"
              id="password"
              name="password"
              placeholder="Password"
              {...register("password", {
              required: "密碼欄位為必填"
            })}
              />
          {errors.password && (
            <p className="text-danger">{errors.password.message}</p>
          )}
            <label htmlFor="password">Password</label>
          </div>
          <button
            className="btn btn-lg btn-primary w-100 mt-3"
            type="submit"
            >
            登入
          </button>
        </form>
      </div>
    </div>
    <p className="mt-5 mb-3 text-muted">&copy; 2024~∞ - 六角學院</p>
    </div>
    </>
  )
}
export default LoginPage;