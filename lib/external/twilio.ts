export async function sendSMS(to: string, body: string): Promise<boolean> {
    // Placeholder for Twilio integration
    console.log(`Sending SMS to ${to}: ${body}`);
    return true;
}

export async function sendWhatsApp(to: string, body: string): Promise<boolean> {
    // Placeholder for Twilio WhatsApp
    console.log(`Sending WhatsApp to ${to}: ${body}`);
    return true;
}
