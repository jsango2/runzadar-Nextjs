import Image from "next/image";
import {
  Section,
  Card,
  Content,
  Eyebrow,
  Title,
  Description,
  Details,
  Distances,
  Actions,
  RegisterLink,
  Media,
  Logo,
} from "./style";

const NightRun = () => (
  <Section aria-labelledby="night-run-title">
    <Card>
      <Content>
        <Eyebrow>Trkački spektakl u Zadru</Eyebrow>
        <Title id="night-run-title">Rentlio Zadar Night Run 2027</Title>
        <Description>
          Pridruži se utrci koja okuplja više od 1500 trkača i doživi Zadar u
          posebnoj noćnoj atmosferi. Od dječjih utrka do polumaratona, pronađi
          svoju stazu i trči s nama!
        </Description>
        <Details>
          <div>
            <dt>Datum</dt>
            <dd>
              <time dateTime="2027-04-03">3.4.2027.</time>
            </dd>
          </div>
          <div>
            <dt>Lokacija</dt>
            <dd>Zadar</dd>
          </div>
        </Details>
        <Distances>5 km · 10 km · polumaraton · dječje utrke</Distances>
        <Actions>
          <RegisterLink href="https://www.zadarnight.run">
            Saznaj više <span aria-hidden="true">→</span>
          </RegisterLink>
        </Actions>
      </Content>
      <Media>
        <video autoPlay muted loop playsInline aria-hidden="true">
          <source src="/nightrun.mp4" type="video/mp4" />
        </video>
        <Logo>
          <Image
            src="/nightrun27.png"
            alt="Zadar Night Run 2027"
            layout="fill"
            objectFit="contain"
            sizes="300px"
          />
        </Logo>
      </Media>
    </Card>
  </Section>
);

export default NightRun;
