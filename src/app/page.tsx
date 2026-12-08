import ExhibitionTrain from "./train/ExhibitionTrain";

const Home = () => {
  return (
    <>
      <noscript>
        <style>{`.train-group.arriving { transform: none; }`}</style>
      </noscript>
      <ExhibitionTrain />
    </>
  );
};

export default Home;
