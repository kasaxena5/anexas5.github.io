import React from "react";
import { Text } from "@fluentui/react/lib/Text";
import WithToolTip from "./HigherOrderComponents/WithToolTip";

export class HoverText extends React.Component {
  render() {
    const { fontSize, content } = this.props;
    const initialFontSize =  `${fontSize}px`
    const finalFontSize =  `${fontSize + 2}px`
    return (
      <Text style={{ fontSize: initialFontSize, transition: 'font-size 0.3s ease' }}
        onMouseEnter={e => e.target.style.fontSize = finalFontSize}
        onMouseLeave={e => e.target.style.fontSize = initialFontSize}>
        { content }
      </Text>
    );
  }
}

export const HoverTextWithToolTip = WithToolTip(HoverText);
