import PropTypes from "prop-types"
import { Container, CardImage } from "./styles.js"
import CartButton from "../CartButton/index.jsx"

function CardProduct({ product }) {
    return (
        <Container>
            <CardImage src={product.url} alt={product.name} />
            <div>
                <p>{product.name}</p>
                <strong>{product.price}</strong>
            </div>
            <CartButton/>
        </Container>
    )
}

CardProduct.propTypes = {
    product: PropTypes.object
}

export default CardProduct