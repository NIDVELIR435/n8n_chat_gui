import {useEffect} from 'react';
import '@n8n/chat/style.css';
import './App.css';
import { createChat } from '@n8n/chat';

declare global {
    interface Window {
        _env_: {
            WEBHOOK_URL: string;
        };
    }
}

export const App = () => {
    useEffect(() => {
         createChat({
            webhookUrl: window._env_?.WEBHOOK_URL ?? '',
            target: '#n8n-chat',
            mode: 'fullscreen',
            chatInputKey: 'chatInput',
            chatSessionKey: 'sessionId',
            loadPreviousSession: true,
            metadata: {},
            showWelcomeScreen: false,
            defaultLanguage: 'en',
            i18n: {
                en: {
                    title:`Sends messages to the webhook: "${window._env_?.WEBHOOK_URL}"`,
                    subtitle: '',
                    footer: '',
                    getStarted: '',
                    inputPlaceholder: '',
                    closeButtonTooltip: 'Close',
                },
            },
            enableStreaming: false,
        });
    }, []);

    return (<></>);
};

export default App;
