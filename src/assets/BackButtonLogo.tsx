import * as React from "react";
import Svg, { Path, SvgProps } from "react-native-svg";
const BackButtonLogo = (props: SvgProps) => (
  <Svg
    width={6}
    height={10}
    viewBox="0 0 6 10"
    fill="none"
    {...props}
  >
    <Path
      d="M4.55556 8.11111L1 4.55556L4.55556 1"
      stroke="#181C2E"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
export default BackButtonLogo;
