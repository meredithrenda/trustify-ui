import React from "react";

import {
  Chatbot,
  ChatbotContent,
  ChatbotConversationHistoryNav,
  ChatbotDisplayMode,
  ChatbotFooter,
  ChatbotFootnote,
  ChatbotHeader,
  ChatbotHeaderActions,
  ChatbotHeaderMain,
  ChatbotHeaderMenu,
  Message,
  MessageBar,
  MessageBox,
} from "@patternfly/chatbot";

import {
  TPA_AGENT_FOOTNOTE,
  TPA_AGENT_POPUP_WELCOME_PROMPTS,
  TPA_INTELLIGENCE_ASSISTANT_DISPLAY_NAME,
} from "./constants";
import { TpaAgentHeaderSettingsMenu } from "./TpaAgentHeaderSettingsMenu";
import { TpaAgentModelSelector } from "./TpaAgentModelSelector";
import { TpaAgentContextLabel } from "./TpaAgentContextLabel";
import type { TpaAgentWelcomePromptItem } from "./TpaAgentWelcomePrompt";
import { TpaAgentWelcomePrompt } from "./TpaAgentWelcomePrompt";
import { useTpaAgent } from "./TpaAgentContext";

import "./tpa-agent.css";

interface TpaAgentChatBodyProps {
  displayMode: ChatbotDisplayMode;
  isVisible?: boolean;
  isCompact?: boolean;
  /** When false, omits chatbot header. Use on Home where the card already provides context. */
  showHeader?: boolean;
  ariaLabel?: string;
  /** Override default welcome prompts (e.g. three cards on Home). */
  welcomePrompts?: Array<{
    title: string;
    description: string;
  }>;
}

export const TpaAgentChatBody: React.FC<TpaAgentChatBodyProps> = ({
  displayMode,
  isVisible = true,
  isCompact = false,
  showHeader = true,
  ariaLabel = TPA_INTELLIGENCE_ASSISTANT_DISPLAY_NAME,
  welcomePrompts: welcomePromptsProp,
}) => {
  const {
    announcement,
    chatHistory,
    contextFocus,
    displayMode: launcherDisplayMode,
    isChatHistoryOpen,
    isSendButtonDisabled,
    messages,
    scrollToBottomRef,
    selectChat,
    sendMessage,
    setIsChatHistoryOpen,
    startNewChat,
    usePageContext,
  } = useTpaAgent();

  const activeDisplayMode =
    displayMode === ChatbotDisplayMode.embedded
      ? displayMode
      : launcherDisplayMode;

  /** Compact input/header only — PF default message avatars are 3rem, not 1.5rem compact. */
  const useCompactInputChrome =
    isCompact || activeDisplayMode !== ChatbotDisplayMode.fullscreen;

  const welcomePromptSource =
    welcomePromptsProp ?? TPA_AGENT_POPUP_WELCOME_PROMPTS;
  const [historyFilter, setHistoryFilter] = React.useState("");

  const visibleChatHistory = chatHistory.filter((conversation) =>
    conversation.title.toLowerCase().includes(historyFilter.toLowerCase()),
  );

  const welcomePrompts: TpaAgentWelcomePromptItem[] = React.useMemo(() => {
    if (contextFocus?.suggestedPrompt) {
      const suggestedPrompt = contextFocus.suggestedPrompt;
      return [
        {
          title: contextFocus.label,
          description: suggestedPrompt,
          onClick: () => sendMessage(suggestedPrompt),
        },
      ];
    }
    return welcomePromptSource.map((prompt) => ({
      title: prompt.title,
      description: prompt.description,
      onClick: () => sendMessage(prompt.description),
    }));
  }, [contextFocus, welcomePromptSource, sendMessage]);

  return (
    <Chatbot
      ariaLabel={ariaLabel}
      className={`tpa-agent-chat${showHeader ? " tpa-agent-chat--popup" : ""}`}
      displayMode={activeDisplayMode}
      isCompact={false}
      isVisible={isVisible}
    >
      <ChatbotConversationHistoryNav
        conversations={visibleChatHistory.map((conversation) => ({
          id: conversation.id,
          text: conversation.title,
        }))}
        displayMode={activeDisplayMode}
        handleTextInputChange={setHistoryFilter}
        isCompact={useCompactInputChrome}
        isDrawerOpen={isChatHistoryOpen}
        newChatButtonProps={{
          isDisabled: messages.length === 0 && chatHistory.length === 0,
        }}
        onDrawerToggle={() => setIsChatHistoryOpen(!isChatHistoryOpen)}
        onNewChat={() => {
          startNewChat();
          setIsChatHistoryOpen(false);
        }}
        onSelectActiveItem={(_event, itemId) => {
          if (typeof itemId === "string") {
            selectChat(itemId);
            setIsChatHistoryOpen(false);
          }
        }}
        searchInputPlaceholder="Search previous conversations..."
        setIsDrawerOpen={setIsChatHistoryOpen}
        drawerContent={
          <>
      {showHeader ? (
        <ChatbotHeader>
          <ChatbotHeaderMain>
            <ChatbotHeaderMenu
              aria-expanded={isChatHistoryOpen}
              isCompact
              onMenuToggle={() => setIsChatHistoryOpen(!isChatHistoryOpen)}
            />
          </ChatbotHeaderMain>
          <ChatbotHeaderActions>
            <TpaAgentModelSelector
              className="tpa-agent-header__model"
              isCompact={useCompactInputChrome}
            />
            <TpaAgentHeaderSettingsMenu isCompact />
          </ChatbotHeaderActions>
        </ChatbotHeader>
      ) : null}
      <ChatbotContent isPrimary>
        <MessageBox announcement={announcement}>
          {messages.length === 0 && (
            <TpaAgentWelcomePrompt
              isCompact={useCompactInputChrome}
              leadText="Ask about SBOMs, advisories, VEX, or policy. Prototype responses only—do not share sensitive data."
              prompts={welcomePrompts}
            />
          )}
          {messages.map((message, index) => {
            if (index === messages.length - 1) {
              return (
                <React.Fragment key={message.id}>
                  <div ref={scrollToBottomRef} />
                  <Message {...message} isCompact={false} isPrimary />
                </React.Fragment>
              );
            }
            return (
              <Message key={message.id} {...message} isCompact={false} isPrimary />
            );
          })}
        </MessageBox>
      </ChatbotContent>
      <ChatbotFooter isCompact={useCompactInputChrome} isPrimary>
        <MessageBar
          alwayShowSendButton
          className="tpa-agent-message-bar"
          displayMode={activeDisplayMode}
          hasAttachButton
          isCompact={useCompactInputChrome}
          isSendButtonDisabled={isSendButtonDisabled}
          onSendMessage={sendMessage}
          placeholder="Send a message..."
        />
        <div className="tpa-agent-message-bar-toolbar">
          <TpaAgentContextLabel />
        </div>
        <ChatbotFootnote {...TPA_AGENT_FOOTNOTE} />
      </ChatbotFooter>
          </>
        }
      />
    </Chatbot>
  );
};
