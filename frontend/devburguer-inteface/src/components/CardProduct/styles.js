import styled from 'styled-components';

export const Container = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  background-color: #fff;
  gap: 20px;
  border-radius: 25px;
  cursor: grab;
  box-shadow: rgba(0, 0, 0, 0.35) 0px 5px 15px;

  div {
    width: 100%;
    height: 80px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    color: #ff8c05;
  }

  p {
    font-weight: 600;
  }

  strong {
    font-size: 22px;
    color: #363636;
    font-weight: 700;
    line-height: 20px;
  }
`;

export const CardImage = styled.img`
  position: absolute;
  height: 100px;
  top: -75px;
`;
