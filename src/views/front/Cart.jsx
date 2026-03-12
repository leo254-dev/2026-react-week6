import axios from "axios";
import { useState, useEffect } from "react";
import Swal from "sweetalert2";
import {useForm} from "react-hook-form";
import { currency } from "../../utils/fifter.js";

let API_BASE;
let API_PATH;
const {VITE_BASE_URL, VITE_API_PATH} = import.meta.env;
API_BASE = VITE_BASE_URL;
API_PATH = VITE_API_PATH;

const Cart = () => {
  const [cart, setCart] = useState([]);
  const {
    register,
    handleSubmit,
    formState: {errors},
    reset
  } = useForm()
  const getCart = async () => {
    try {
      const url = `${API_BASE}/api/${API_PATH}/cart`;      
      const res = await axios.get(url);
      setCart(res.data.data);
    } catch (error) {
      console.log(error.response.data);
    }
  };

  const deleteCart = async (id) => {
    try {
      const url = `${API_BASE}/api/${API_PATH}/cart/${id}`;
      const res = await axios.delete(url);
      Swal.fire({
        timer: 2000,
        title: `該品項${res.data.message}`
      });
      getCart();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: `${error.response.data}`,
      });
    }
  };

  const deleteCartAll = async () => {
    try {
      const url = `${API_BASE}/api/${API_PATH}/carts`;
      const res = await axios.delete(url);
      Swal.fire({
        timer: 2000,
        title: `全品項${res.data.message}`
      });
      getCart();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: `${error.response.data}`,
      });
    }
  };
const onSubmit = handleSubmit((data) => {
    console.log(data);
    const {message, ...user} = data;
  
    const userInfo = {
      data:{
        user,
        message
      }
    }
    checkout(userInfo)
  })
  const checkout = async(data) => {
    try{
      const res = await axios.post(`${API_BASE}/v2/api/${API_PATH}/order`, data)
      setCart({})
      Swal.fire({
        timer: 2000,
        title: `${res.data.message}`
      });
    }catch (error){
      Swal.fire({
        icon: "error",
        title: `${error.response.data.message}`,
      });
    }
    finally{
      reset()
    }
  }
  
  const updateCart = async (id, qty = 1) => {
    try {
      const url = `${API_BASE}/api/${API_PATH}/cart/${id}`;

      const data = {
        product_id: id,
        qty,
      };
      const res = await axios.put(url, { data });
      Swal.fire({
        timer: 2000,
        title: res.data.message
      });
      getCart();
    } catch (error) {
      Swal.fire({
        icon: "error",
        title: `${error.response.data}`,
      });
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      getCart();
    }, 0);

    return () => {
      clearTimeout(timer); 
    };

  }, []);

  return (
    <div className="container mt-4">
      <div className="text-end">
        {cart?.carts?.length > 0 && (
          <button className="btn btn-outline-danger" type="button" onClick={deleteCartAll}>
            清空購物車
          </button>
        )}
      </div>
      <table className="table align-middle">
        <thead>
          <tr>
            <th></th>
            <th>品名</th>
            <th>數量/單位</th>
            <th>單價</th>
          </tr>
        </thead>
        <tbody>
          {cart?.carts &&
            cart?.carts.map((item) => (
              <tr key={item.id}>
                <td>
                  <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => deleteCart(item.id)}>
                    <i className="bi bi-x" /> 刪除
                  </button>
                </td>
                <td>{item.product.title}</td>
                <td>
                  <div className="input-group input-group-sm">
                    <input type="number" className="form-control" min="1" defaultValue={item.qty} key={item.qty} onChange={(e) => updateCart(item.id, Number(e.target.value))} />
                    <div className="input-group-text">/{item.product.unit}</div>
                  </div>
                </td>
                <td className="text-end">
                  {item.final_total !== item.total && <small className="text-success">折扣價：</small>}
                  {currency(Number(item.final_total))}
                </td>
              </tr>
            ))}
        </tbody>
        <tfoot>
          <tr>
            <td colSpan="3" className="text-end">
              總計
            </td>
            <td className="text-end">{currency(Number(cart?.total))}</td>
          </tr>
          {cart?.final_total !== cart?.total ? (
            <tr>
              <td colSpan="3" className="text-end text-success">
                折扣價
              </td>
              <td className="text-end text-success">{currency(cart?.final_total)}</td>
            </tr>
          ) : (
            ""
          )}
        </tfoot>
      </table>
      <div className="my-5 row justify-content-center">
          <form className="col-md-6" onSubmit={onSubmit}>
            <div className="mb-3">
              <label htmlFor="email" className="form-label">Email</label>
              <input id="email" name="email" type="email" className="form-control" placeholder="請輸入 Email"
              {...register('email', {
              required: 'Email欄位必填',
              pattern:{
                value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                message: '格式錯誤，請輸入正確Email'
              }
            })} />
            {errors.email && <p className="text-danger my-2">{errors.email.message}</p> }
            </div>

            <div className="mb-3">
              <label htmlFor="name" className="form-label">收件人姓名</label>
              <input id="name" name="姓名" type="text" className="form-control" placeholder="請輸入姓名"{...register('name', {
                required:'收件人姓名欄位必填'
            })}/>
             {errors.name && <p className="text-danger my-2">{errors.name.message}</p>}
            </div>

            <div className="mb-3">
              <label htmlFor="tel" className="form-label">收件人電話</label>
              <input id="tel" name="電話" type="tel" className="form-control" placeholder="請輸入電話" {...register('tel', {
              required: '收件人電話欄位必填',
              pattern:{
                value: /^(0[2-8]\d{7}|09\d{8})$/,
                message: '格式錯誤，請輸入正確電話'
              }
            })}/>
            {errors.tel && <p className="text-danger my-2">{errors.tel.message}</p>}
            </div>

            <div className="mb-3">
              <label htmlFor="address" className="form-label">收件人地址</label>
              <input id="address" name="地址" type="text" className="form-control" placeholder="請輸入地址"  {...register("address", {
                required: "收件人地址欄位必填",
              })}/>
               {errors.address && <p className="text-danger my-2">{errors.address.message}</p>}
            </div>

            <div className="mb-3">
              <label htmlFor="message" className="form-label">留言</label>
              <textarea id="message" className="form-control" cols="30" rows="10" {...register('message')}></textarea>
            </div>
            <div className="text-end">
              <button type="submit" className="btn btn-danger"  disabled={cart.carts?.length === 0}>送出訂單</button>
            </div>
          </form>
        </div>
    </div>
  );
};

export default Cart;