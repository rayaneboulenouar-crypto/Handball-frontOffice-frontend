import { Calendar, HomeHero, JoinBanner, News, Promos, ShopRow, SquadRow, StatsBand, TeamTiles } from "../components/HomeSections.jsx";

export default function Home() {
  return (
    <>
      <HomeHero />
      <Calendar />
      <News />
      <Promos />
      <ShopRow />
      <TeamTiles />
      <SquadRow />
      <StatsBand />
      <JoinBanner />
    </>
  );
}
