import Lottie from "lottie-react";

import {
  HeroTitle,
  HeroTitle2,
  HeroWrap,
  ButtonWrap,
  SubTitle,
  Overlay,
} from "./style.js";
import Button from "../button/button";
// import HeroVideo from "../../video/kraciVideo.mp4";
import useWindowSize from "../helper/usewindowsize";
// import { Link as Veza } from "react-scroll";
import HeroXmas from "../../images/herosmall.jpg";
import Image from "next/image";

const HeroChristmas = () => {
  const size = useWindowSize();
  return (
    <HeroWrap>
      <Overlay />
      {/* <h1 style={{ display: "none" }}>
        Prvi rekreativni trkački klub u Zadru. Od početnika do naprednih trkača.
      </h1> */}
      {/* <video autoPlay muted loop="loop" className="videoHero" playsInline>
        <source src="/kraciVideo.mp4" type="video/mp4" />
      </video> */}
      <HeroTitle>Zadar Christmas Run</HeroTitle>
      <SubTitle>Humanitarna božićna utrka</SubTitle>
      <HeroTitle2>27.12.2026., Nedjelja, 15:30h</HeroTitle2>
      <Image src="/xmas2019.png" layout="fill" objectFit="cover" />
      <ButtonWrap
        as="a"
        href="https://www.traceysport.com/eventCalendar/eventDetails/3193-zadar-christmas-run-2026/registerToRace?eventId=3193&raceId=9110"
        style={{
          position: "relative",
          zIndex: "10",
          cursor: "pointer",
          display: "flex",
          justifyContent: "center",
          textDecoration: "none",
        }}
      >
        <Button
          title="Prijavi se"
          width="300"
          height="51"
          fontWeight="700"
          colorText="black"
        />
      </ButtonWrap>
    </HeroWrap>
  );
};

export default HeroChristmas;
