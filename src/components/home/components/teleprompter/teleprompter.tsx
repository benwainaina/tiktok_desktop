import { useState } from "react";
import Marquee from "react-fast-marquee";
import "./teleprompter.component.css";
import { EXTERNAL_CONSTANTS } from "../../../constants/constants";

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
