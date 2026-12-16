import CategoriesCarousel from '../../components/Categories Carousel/index.jsx'
import OffersCarousel from '../../components/Offers Carousel/index.jsx'
import { Banner, Container, Content } from './styles.js'

function Home() {

    return (
        <main>
            <Banner>
                <h1>Bem-vindo(a)</h1>
            </Banner>
            <Container>
                <Content>
                    <CategoriesCarousel />
                    <OffersCarousel />
                </Content>
                <footer>
                    <h3>Desenvolvido pela equipe NEXIS©</h3>
                </footer>
            </Container>

        </main>
    )
}

export default Home