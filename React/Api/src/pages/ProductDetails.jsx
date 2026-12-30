import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../config/AxiosConfig";
import { FaStar } from "react-icons/fa";

const ProductDetails = () => {
  const productId = useParams().id;

  const [product, setProduct] = useState({});

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProductDetails = async (productId) => {
    try {
      const res = await api.get(`/products/${productId}`);
      setProduct(res.data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProductDetails(productId);
  }, []);

  return (
    <>
      {loading ? (
        <div className="w-full h-[90vh] flex justify-center items-center">
          <div className="text-6xl">
            <AiOutlineLoading className="animate-spin text-green-500" />
          </div>
        </div>
      ) : error ? (
        <div className="w-full h-[90vh] flex justify-center items-center">
          <div className="flex flex-col gap-4 items-center justify-center">
            <VscErrorCompact className=" text-red-500 text-6xl" />
            {error}
          </div>
        </div>
      ) : (
        <div className="h-screen flex ">
            <div>
                <img
                  src={product.image}
                  alt=""
                  className="w-md h-md pt-10 mx-20  object-contain"
                />
            </div>


            <div className=" h-full w-200 p-3 pt-20">
              <h2 className="text-2xl font-semibold">{product.title}</h2>

              <p className="flex items-center gap-1 mt-2">
                <FaStar className="text-yellow-400" />
                <span className="font-semibold">{product.rating?.rate}</span>
                <span className="text-gray-500 text-sm">({product.rating?.count} reviews)</span>
              </p>

              <p className="text-2xl font-bold mt-3 ">₹ {product.price*100}</p>
              
              <p className="pt-3 pb-3 font-semibold"><span className="font-bold">Category: </span>{product.category}</p>
              <p><span className="font-bold text-lg">About this item: </span> <br />{product.description}</p>
              
            </div>
        </div>
      )}
    </>
  );
};

export default ProductDetails;