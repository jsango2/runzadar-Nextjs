import styled from "styled-components";

export const Section = styled.section`
  padding: 64px 6%;
  @media only screen and (max-width: 600px) {
    padding: 40px 5%;
  }
`;

export const Card = styled.div`
  display: grid;
  grid-template-columns: 1.1fr 1fr;
  overflow: hidden;
  border-radius: 28px;
  background: linear-gradient(135deg, #57252e, #2e202c);
  @media only screen and (max-width: 800px) {
    grid-template-columns: 1fr;
  }
`;

export const Content = styled.div`
  padding: 56px 40px;
  @media only screen and (max-width: 600px) {
    padding: 32px 24px;
  }
`;

export const Eyebrow = styled.p`
  margin-bottom: 16px;
  color: #f9ff00;
  font-size: 13px;
  font-weight: 700;
  letter-spacing: 0.08em;
  line-height: 1.5;
  text-transform: uppercase;
`;

export const Title = styled.h2`
  max-width: 460px;
  font-size: clamp(32px, 3.6vw, 48px);
  font-style: italic;
  font-weight: 900;
  line-height: 1.1;
`;

export const Description = styled.p`
  margin-top: 24px;
  color: #f0e4e7;
  font-size: 17px;
  line-height: 1.6;
`;

export const Details = styled.dl`
  display: flex;
  flex-wrap: wrap;
  gap: 20px 28px;
  margin: 28px 0 18px;
  dt {
    margin-bottom: 8px;
    color: #e0c7ce;
    font-size: 13px;
  }
  dd {
    margin: 0;
    font-size: 20px;
    font-weight: 700;
  }
`;

export const Route = styled.p`
  color: #f0e4e7;
  font-size: 14px;
  line-height: 1.6;
`;

export const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 20px 28px;
  margin-top: 32px;
  a:focus-visible {
    outline: 3px solid white;
    outline-offset: 5px;
  }
`;

export const RegisterLink = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-height: 51px;
  padding: 14px 32px;
  border-radius: 30px;
  background: #f9ff00;
  color: #191b26;
  font-size: 18px;
  font-weight: 700;
  text-decoration: none;
  transition: background-color 0.2s ease;
  &:hover {
    background: #dde000;
  }
`;

export const ReadMoreLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 10px;
  min-height: 44px;
  color: white;
  font-size: 16px;
  font-weight: 600;
  text-decoration: none;
  &:hover {
    text-decoration: underline;
    text-underline-offset: 5px;
  }
`;

export const Photo = styled.div`
  position: relative;
  min-height: 320px;
  @media only screen and (max-width: 600px) {
    min-height: 260px;
  }
`;
