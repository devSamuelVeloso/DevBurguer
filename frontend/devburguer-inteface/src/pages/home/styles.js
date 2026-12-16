import styled from 'styled-components';
import BannerHome from '../../assets/hero-home-page.jpg';
import Background from '../../assets/background2-login.png';

export const Container = styled.section`
  background:
    linear-gradient(rgba(255, 255, 255, 0.8), rgba(255, 255, 255, 0.8)),
    url('${Background}');
  background-size: cover;
  background-position: center;
  min-height: 500px;

  footer {
    width: 100%;
    padding: 24px 16px;
    margin-top: 20px;
    background-color: #171717;
    border-top: 2px solid #9855a5;
    display: flex;
    align-items: center;
    justify-content: center;
}

footer h3 {
    color: #bdbdbd;
    font-size: 14px;
    font-weight: 500;
    letter-spacing: 0.5px;
    text-align: center;
    margin: 0;
}
`;

export const Content = styled.div`
  padding-bottom: 50px;
`;

export const Banner = styled.div`
  background:
    linear-gradient(rgba(0, 0, 0, 0.2), rgba(0, 0, 0, 0.2)),
    url('${BannerHome}');
  background-size: cover;
  background-position: center;
  min-height: 500px;
  width: 100vw;

  h1 {
    font-family: 'Road Rage', sans-serif;
    font-size: 80px;
    color: #f4f4f4;
    position: absolute;
    right: 20%;
    top: 10%;
  }
`;
