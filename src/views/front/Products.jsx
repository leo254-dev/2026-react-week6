import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import { RotatingLines } from "react-loader-spinner";
let API_BASE;
let API_PATH;
const {VITE_BASE_URL, VITE_API_PATH} = import.meta.env;
API_BASE = VITE_BASE_URL;
API_PATH = VITE_API_PATH;

function Products() {
  const navigate = useNavigate();

  const [lodaingCartId,setLodaingCartId] = useState(null);
  const [products, setProducts] = useState([]);
  const handleViewMore = (id) => {
      navigate(`/product/${id}`);
  };
    const addToCart = async (id, qty = 1) => {
      setLodaingCartId(id)
      const data = {
        product_id: id,
        qty,
      };
    try {
      const res = await axios.post(`${API_BASE}/api/${API_PATH}/cart`, { data });
      Swal.fire({
        timer: 2000,
        title: res.data.message
      });
      console.log(res.data);
    } catch (error) {
      console.log(error);
      
      Swal.fire({
        icon: "error",
        timer: 2000,
        title: "加入購物車失敗"
      });;
    }
    finally{
      setLodaingCartId(null)
    }
  };
  useEffect(() => {
    const getProducts = async()=>{
      try {
        const res = await axios.get(`${API_BASE}/api/${API_PATH}/products`);
        setProducts(res.data.products);
      } catch  {
        Swal.fire({
          icon: "error",
          timer: 2000,
          title: "取得產品資料失敗"
        });;
      }
    }
    getProducts();
  }, []);
  
  return(
    <div className="container mt-4">
      <div className="row">
        {products.map((product) => (
          <div className="col-md-4 mb-3" key={product.id}>
            <div className="card">
              <img src={product.imageUrl} className="card-img-top" alt={product.title}/>
              <div className="card-body">
                <h5 className="card-title">{product.title}</h5>
                <p className="card-text">{product.description}</p>
                <p className="card-text">
                  <strong>價格:</strong> {product.price} 元
                </p>
                <p className="card-text">
                  <small className="text-muted">單位: {product.unit}</small>
                </p>
                <div className="d-flex justify-content-between">
                <button className="btn btn-primary" onClick={() => handleViewMore(product.id)} >查看更多</button>
                <button className="btn btn-success" onClick={() => addToCart(product.id)}>
                  {
                    lodaingCartId === product.id ? (
                      <RotatingLines
                      color='grey'
                      width={80}
                      height={16}/>
                    ):'加入購物車'
                  }
                </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
    )
  }
export default Products;