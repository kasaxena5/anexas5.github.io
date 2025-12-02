import { Component } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { TooltipHost } from '@fluentui/react/lib/Tooltip'

export default function WithToolTip(WrappedComponent) {
    return class extends Component {
        render() {
            const uniqueId = uuidv4();
            const { tooltipContent, ...props } = this.props;
            return (
                <TooltipHost
                    content={tooltipContent}
                    id={uniqueId}
                    styles={{
                        root: { display: 'inline-block' },
                    }}
                >
                    <WrappedComponent {...props} />
                </TooltipHost>
            );
        }
    };
}