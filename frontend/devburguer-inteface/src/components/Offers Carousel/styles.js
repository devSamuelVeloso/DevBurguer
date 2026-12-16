import styled from 'styled-components';

export const Container = styled.div`
  .carousel-item {
    padding-right: 40px;
    padding-left: 40px;
    padding-bottom: 15px;
  }
  overflow-x: hidden;

  .react-multi-carousel-list {
    overflow: visible;
  }
`;

export const Title = styled.h2`
  font-size: 32px;
  font-weight: 800;
  color: #61a120;
  padding-bottom: 12px;
  position: relative;
  text-align: center;
  margin-bottom: 75px;
  margin-top: 33px;

  &::after {
    content: '';
    position: absolute;
    width: 56px;
    height: 4px;
    background-color: #61a120;
    bottom: 13px;
    left: calc(50% - 28px);
  }
`;
