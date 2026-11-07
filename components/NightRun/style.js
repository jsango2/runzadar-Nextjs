import styled from "styled-components";

import {
  Card as BaseCard,
  Description as BaseDescription,
  Details as BaseDetails,
  Route,
  Photo,
  RegisterLink as BaseRegisterLink,
} from "../XmasRun/style";

export {
  Section,
  Content,
  Eyebrow,
  Title,
  Actions,
} from "../XmasRun/style";

export const Card = styled(BaseCard)`
  background: linear-gradient(135deg, #183c57, #202638);
`;

export const Description = styled(BaseDescription)`
  color: #e0eaf3;
`;

export const Details = styled(BaseDetails)`
  dt {
    color: #b8cfe0;
  }
`;

export const Distances = styled(Route)`
  color: #e0eaf3;
`;

export const RegisterLink = styled(BaseRegisterLink)`
  gap: 12px;
`;

export const Media = styled(Photo)`
  display: flex;
  align-items: center;
  justify-content: center;
  background: #0f162b;
  isolation: isolate;

  video {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &::after {
    content: "";
    position: absolute;
    inset: 0;
    background: rgba(15, 22, 43, 0.45);
  }
`;

export const Logo = styled.div`
  position: relative;
  z-index: 1;
  width: min(80%, 300px);
  height: 260px;
`;
