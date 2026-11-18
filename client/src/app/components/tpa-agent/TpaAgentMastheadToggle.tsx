import type React from "react";

import { Button, Tooltip } from "@patternfly/react-core";

import { TPA_INTELLIGENCE_ASSISTANT_SHORT_NAME } from "./constants";
import { TpaAgentChatIcon } from "./TpaAgentChatIcon";
import { useTpaAgent } from "./TpaAgentContext";

/** Masthead entry point for the page-level intelligent assistant. */
export const TpaAgentMastheadToggle: React.FC = () => {
  const { chatbotVisible, toggleChatbot } = useTpaAgent();
  const action = chatbotVisible ? "Close" : "Open";

  return (
    <Tooltip content={`${action} ${TPA_INTELLIGENCE_ASSISTANT_SHORT_NAME}`}>
      <Button
        aria-expanded={chatbotVisible}
        aria-label={`${action} ${TPA_INTELLIGENCE_ASSISTANT_SHORT_NAME}`}
        className="masthead-control-button"
        icon={<TpaAgentChatIcon className="tpa-agent-masthead-icon" />}
        onClick={toggleChatbot}
        variant="control"
      />
    </Tooltip>
  );
};
