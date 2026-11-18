import type React from "react";

import {
  TPA_AGENT_POPUP_WELCOME_PROMPTS,
  TPA_INTELLIGENCE_ASSISTANT_SHORT_NAME,
} from "./constants";
import { TpaAgentChatBody } from "./TpaAgentChatBody";
import { useTpaAgent } from "./TpaAgentContext";

export const TpaAgentLauncher: React.FC = () => {
  const { chatbotVisible, displayMode } = useTpaAgent();

  return (
    <TpaAgentChatBody
      ariaLabel={TPA_INTELLIGENCE_ASSISTANT_SHORT_NAME}
      displayMode={displayMode}
      isVisible={chatbotVisible}
      welcomePrompts={TPA_AGENT_POPUP_WELCOME_PROMPTS}
    />
  );
};
