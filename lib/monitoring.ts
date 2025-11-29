export const Sentry = {
    captureException: (error: any, context?: any) => {
        console.error('[Sentry Mock] Exception captured:', error);
        if (context) console.error('[Sentry Mock] Context:', context);
        // In real app: Sentry.captureException(error, { extra: context });
    },
    captureMessage: (message: string, level: 'info' | 'warning' | 'error' = 'info') => {
        console.log(`[Sentry Mock] [${level.toUpperCase()}] ${message}`);
        // In real app: Sentry.captureMessage(message, level);
    },
    captureEvent: (name: string, properties?: any) => {
        console.log(`[Sentry Mock] Event: ${name}`, properties);
        // In real app: Analytics.track(name, properties);
    }
};
