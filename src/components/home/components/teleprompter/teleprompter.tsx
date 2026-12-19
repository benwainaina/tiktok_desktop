import { useEffect, useState } from "react";
import Marquee from "react-fast-marquee";
import "./teleprompter.component.css";
import { EXTERNAL_CONSTANTS } from "../../../constants/constants";

let SUBSCRIBE_PROMPTS = [
  "https://benwainaina.github.io/sub-prompt-1.wav",
  "https://benwainaina.github.io/sub-prompt-2.wav",
  "https://benwainaina.github.io/sub-prompt-3.wav",
  "https://benwainaina.github.io/sub-prompt-4.wav",
  "https://benwainaina.github.io/sub-prompt-5.wav",
];

export const TeleprompterComponent = ({ gameName }: any) => {
  const [advertContent, setAdvertContent] = useState<any[]>([
    {
      title: "youtube: gamer anthem tv",
      icon: "https://i.postimg.cc/2V0vg8L5/1384060-1.png",
    },
    {
      title: "instagram: gamer anthem tv",
      icon: "https://i.postimg.cc/hXGvmLG5/purple-gradiend-social-media-logo-197792-1883-1.png",
    },
    {
      title: "tiktok: gamer anthem tv",
      icon: "https://i.postimg.cc/N5dTZf2M/3046121-1.png",
    },
    { title: EXTERNAL_CONSTANTS.message },
    { title: `Game name = ${gameName}` },
  ]);

  useEffect(() => {
    const randomTalkTimeGen = () => 5 * 60 * 1000;
    const audioPlayer = new Audio();
    let randomTalkTime = randomTalkTimeGen();
    const shuffleInPlace = (array: any) => {
      for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
      }
      return array;
    };
    const interval = setInterval(() => {
      SUBSCRIBE_PROMPTS = shuffleInPlace(SUBSCRIBE_PROMPTS);
      const isPlaying =
        !audioPlayer.paused &&
        !audioPlayer.ended &&
        audioPlayer.currentTime > 0;

      if (!isPlaying) {
        const audioIndex =
          Math.floor(Math.random() * SUBSCRIBE_PROMPTS.length - 1) ?? 0;
        randomTalkTime = randomTalkTimeGen();
        audioPlayer.src = SUBSCRIBE_PROMPTS[audioIndex < 0 ? 0 : audioIndex];
        audioPlayer.play();
      }
    }, randomTalkTime);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="advertContent__topWrapper">
      <Marquee speed={20} direction="right">
        <div className="advertContent">
          {advertContent.map((content, index) => {
            return (
              <AdvertContentComponent
                key={index}
                payload={{
                  ...content,
                  isLast: index === advertContent.length - 1,
                }}
              />
            );
          })}
        </div>
      </Marquee>
    </div>
  );
};

const AdvertContentComponent = ({ payload }: any) => {
  return (
    <div className="advertContent__wrapper">
      {payload.icon && (
        <div className="advertContent__content__img">
          <img
            className="advertContent__content__wrapper__img"
            src={payload.icon}
            alt=""
          />
        </div>
      )}
      <span className="advertContent__content__instructions">
        {payload.title}
      </span>
      {payload.isLast && (
        <div className="advertContent__content__divider"> </div>
      )}
    </div>
  );
};
