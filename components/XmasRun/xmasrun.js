import Image from "next/image";
import Link from "next/link";
import {
  Section,
  Card,
  Content,
  Eyebrow,
  Title,
  Description,
  Details,
  Route,
  Actions,
  RegisterLink,
  ReadMoreLink,
  Photo,
} from "./style";

const XmasRun = () => (
  <Section aria-labelledby="xmas-run-title">
    <Card>
      <Content>
        <Eyebrow>Humanitarna božićna utrka</Eyebrow>
        <Title id="xmas-run-title">Zadar Christmas Run 2026</Title>
        <Description>
          Stavi božićnu kapicu, pridruži nam se na utrci i učini dobro sa
          svakim pretrčanim kilometrom!
        </Description>
        <Details>
          <div>
            <dt>Datum</dt>
            <dd>
              <time dateTime="2026-12-27">27.12.2026.</time>
            </dd>
          </div>
          <div>
            <dt>Start</dt>
            <dd>15:30 h</dd>
          </div>
          <div>
            <dt>Duljina</dt>
            <dd>5 km</dd>
          </div>
        </Details>
        <Route>Puntamika (D-Marin Borik) → Muraj</Route>
        <Actions>
          <RegisterLink href="https://www.traceysport.com/eventCalendar/eventDetails/3193-zadar-christmas-run-2026/registerToRace?eventId=3193&raceId=9110">
            Prijavi se
          </RegisterLink>
          <Link href="/christmasrun" passHref>
            <ReadMoreLink>
              Pročitaj više <span aria-hidden="true">→</span>
            </ReadMoreLink>
          </Link>
        </Actions>
      </Content>
      <Photo>
        <Image
          src="/xmas2019.png"
          alt="Trkači s božićnim kapicama na utrci Zadar Christmas Run uz more"
          layout="fill"
          objectFit="cover"
          sizes="(max-width: 800px) 100vw, 50vw"
        />
      </Photo>
    </Card>
  </Section>
);

export default XmasRun;
