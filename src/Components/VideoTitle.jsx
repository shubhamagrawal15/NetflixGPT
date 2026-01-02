const VideoTitle = ({ title, overview }) => {
  return (
    <div className="w-screen aspect-video pt-[15%] absolute px-24 text-white bg-gradient-to-r  from-black">
      <h1 className="text-5xl font-bold">{title}</h1>
      {/* <h1 className="text-5xl font-bold">Humsafar</h1> */}
      <p className="py-6 text-lg w-2/5 ">{overview}</p>
      {/* <p className="py-6 text-lg w-2/5 ">In a journey shaped by love, dreams, and emotional choices, Badri and Vaidehi discover the true meaning of companionship. Sun Mere Humsafar beautifully captures a bond built on trust, longing, and togetherness—where love becomes a promise to walk side by side through every challenge and every moment of life</p> */}
      <div className="flex gap-4 mt-6">
        <button className="flex items-center gap-2 bg-white text-black px-6 py-3 text-lg font-semibold rounded-md hover:bg-gray-200 transition">
          ▶ Play
        </button>

        <button className="flex items-center gap-2 bg-gray-600/70 text-white px-6 py-3 text-lg font-semibold rounded-md hover:bg-gray-600 transition">
          More Info
        </button>
      </div>
    </div>
  );
};

export default VideoTitle;
