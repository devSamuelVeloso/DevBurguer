import { ContainerButton } from "./styles.js"
import CartImg from "../../assets/Vector.svg"

function CartButton(){
    return( 
        <ContainerButton>
            <img src={CartImg} alt="Cart Button Img" />
        </ContainerButton>
    )
}

export default CartButton