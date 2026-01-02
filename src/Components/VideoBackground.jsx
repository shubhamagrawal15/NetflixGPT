
import { useDispatch, useSelector } from "react-redux";
import useTrailerVideo from "../hooks/useTrailerVideo";


const VideoBackground = ({ movieId }) => {

 
  const trailerVideo = useSelector(
    (store) => store.movies.trailerVideo
  );
  useTrailerVideo(movieId)


 

  return (
    <div className="w-screen">
      {trailerVideo?.key && (
        <iframe className="w-screen aspect-video"
          // ${trailerVideo.key}   8v-TWxPWIWc
          src={`https://www.youtube.com/embed/${trailerVideo.key}?autoplay=1&mute=1`}
          title="YouTube player"
          allow="autoplay; encrypted-media"
        />
      )}
    </div>
  );
};

export default VideoBackground;
