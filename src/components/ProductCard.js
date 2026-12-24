import { useDispatch, useSelector } from "react-redux";
import { add, remove } from "../store/cartSlice";
import "./ProductCard.css";

export const ProductCard = ({product}) => {
  const dispatch = useDispatch();
  const products = useSelector(state => state.cartState.cartList);
  const {id, name, price, image} = product;
  const isInCart = products.some(item => item.id === id);

  return (
    <div className="product">
      <img src={image} alt={name} />
      <p className="name">{name}</p>
      <div className="action">
        <p>${price}</p>
        { isInCart ? (<button className="remove" onClick={() => dispatch(remove(product))}>Remove</button>): (<button onClick={() => dispatch(add(product))}>Add to Cart</button>)}
      </div>
    </div>
  )
}
