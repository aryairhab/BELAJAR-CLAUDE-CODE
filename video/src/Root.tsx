import { Composition, Series } from "remotion";
import { Scene01Problem } from "./scenes/Scene01Problem";
import { Scene02Idle } from "./scenes/Scene02Idle";
import { Scene03Reveal } from "./scenes/Scene03Reveal";
import { Scene04Needs } from "./scenes/Scene04Needs";
import { Scene05Catalog } from "./scenes/Scene05Catalog";
import { Scene06Request } from "./scenes/Scene06Request";
import { Scene07Delivery } from "./scenes/Scene07Delivery";
import { Scene08Owner } from "./scenes/Scene08Owner";
import { Scene09Close } from "./scenes/Scene09Close";
import { Mix } from "./Mix";
import { Finish } from "./Finish";
import { Punch } from "./Punch";
import timing from "./timing.json";
import "./fonts";

const scenes = [Scene01Problem, Scene02Idle, Scene03Reveal, Scene04Needs, Scene05Catalog, Scene06Request, Scene07Delivery, Scene08Owner, Scene09Close];

const Furnishare: React.FC = () => (
  <>
  <Punch>
  <Series>
    {scenes.map((S, i) => (
      <Series.Sequence key={i} durationInFrames={timing.scenes[i].durationFrames} name={`Scene ${i + 1}`}>
        <S />
      </Series.Sequence>
    ))}
  </Series>
  </Punch>
  <Finish />
  <Mix />
  </>
);

export const RemotionRoot = () => (
  <Composition id="Furnishare" component={Furnishare} durationInFrames={timing.totalFrames} fps={30} width={1920} height={1080} />
);
