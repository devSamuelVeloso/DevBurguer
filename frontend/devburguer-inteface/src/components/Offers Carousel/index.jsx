import { useEffect, useState } from 'react'
import { api } from '../../services/api.js'
import CarouselModule from 'react-multi-carousel'
import "react-multi-carousel/lib/styles.css";
import { Container, Title } from './styles.js'
import CardProduct from '../CardProduct/index.jsx';

const Carousel = CarouselModule.default

function OffersCarousel() {
  const [offers, setOffers] = useState([])

  useEffect(() => {
    async function loadProducts() {
      const { data } = await api.get('/products')
      console.log(data)
      const onlyOffers = data.filter((product) => product.offer === true)
      console.log(onlyOffers)

      setOffers(onlyOffers)
    }
    loadProducts()

  }, [])

  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 3000 },
      items: 4,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1280 },
      items: 4,
    },
    tablet: {
      breakpoint: { max: 1280, min: 690 },
      items: 3,
    },
    mobile: {
      breakpoint: { max: 690, min: 0 },
      items: 2,
    },
  }

  return (
    <Container>
      <Title>OFERTAS</Title>
      <Carousel responsive={responsive}
        infinite={true}
        arrows={true}
        itemClass="carousel-item"
        partialVisible={false}>
        {offers.map((product) => (
          <CardProduct key={product.id} product={product} />
        ))}
      </Carousel>
    </Container>
  )
}

export default OffersCarousel